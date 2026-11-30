import { getPrisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { publishEvent } from "@/lib/events";
import {
  ConnectorUnavailableError,
  connectorFromPartnerConfig,
  definitionForCode,
  definitionForConnectorType,
  resolveConnectorByCode,
  type ConnectorDefinition,
} from "@/services/connectors/registry";
import type { IConnector } from "@/services/connectors/interface";
import type { PartnerQr, PaymentResult } from "@/services/connectors/types";
import { getRoute } from "@/services/routing/routes";
import {
  NoRouteError,
  executeRoute,
  isBusinessError,
  planRoute,
  type RouteAttempt,
} from "@/services/routing/routeEngine";
import { OUTBOX_PENDING, dispatchSoon } from "@/server/services/webhook.service";
import { notifyPaymentResult } from "@/services/notification/sender";
import { QrError, generateQr, type QrDto } from "@/server/services/qr.service";
import { renderQrPng, type QrSize } from "@/services/qr/vietqr";

/**
 * Bridges the Transaction Engine and PSP connectors:
 *  - initiatePayment: Route Engine picks the partner for the payment method (merchant
 *    priority + fallback), then either builds the PSP payment URL (redirect connectors) or
 *    renders the VietQR code (qr); the transaction moves Created → Pending
 *  - applyPaymentResult: apply a verified PSP result (IPN) atomically
 *  - syncPaymentStatus: ask the PSP (server-to-server query) for a Pending transaction whose
 *    IPN has not arrived and apply a final answer — the "retry" path when an IPN is lost
 */

const APP_URL = process.env.APP_URL ?? process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:4000";

export class PaymentError extends Error {
  constructor(
    public readonly code: "NOT_FOUND" | "CONFLICT" | "VALIDATION_ERROR" | "SERVICE_UNAVAILABLE",
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "PaymentError";
  }
}

export function defaultReturnUrl(connectorCode: string): string {
  return `${APP_URL}/pay/${connectorCode}/return`;
}

/** Hosted payment page of a transaction (method picker / QR screen). */
export function hostedPaymentUrl(txnCode: string): string {
  return `${APP_URL}/pay/${encodeURIComponent(txnCode)}`;
}

interface RoutingInfo {
  partnerConfigId: number;
  connectorType: string;
  fallbackUsed: boolean;
  attempts: RouteAttempt[];
}

/** Wallet QR returned by the PSP (MoMo `qrCodeUrl`, ZaloPay `qr_code`), rendered to PNG by Payment Hub. */
export interface PartnerQrDto {
  qr_id: number;
  type: "PartnerQR";
  provider: string;
  size: number;
  raw_data: string;
  image_base64: string;
  image_url: null;
  deeplink: string | null;
  transfer_note: null;
  bank: null;
  expires_at: string | null;
  created_at: string;
}

export type InitiatedPayment =
  | ({ kind: "redirect"; paymentUrl: string; qr?: PartnerQrDto } & RoutingInfo)
  | ({ kind: "qr"; paymentUrl: string; qr: QrDto } & RoutingInfo);

/** Turn a NoRouteError into the API-facing 503 (with why each partner was not used). */
export function noRouteToPaymentError(e: NoRouteError): PaymentError {
  if (e.reason === "unknown_method") {
    return new PaymentError("VALIDATION_ERROR", "Unsupported payment method");
  }
  return new PaymentError("SERVICE_UNAVAILABLE", "Payment method is not available", {
    payment_method: e.method,
    reason: e.reason,
    skipped: e.skipped.map((s) => ({ partner_config_id: s.partnerConfigId, reason: s.reason })),
    // Partner error messages stay in the server log — they can describe internal config.
    attempts: e.attempts.map((a) => ({ partner_config_id: a.partnerConfigId, ok: a.ok })),
  });
}

export async function initiatePayment(
  txnCode: string,
  paymentMethod: string,
  ipAddress: string | undefined,
  opts: { qrSize?: QrSize } = {},
): Promise<InitiatedPayment> {
  const prisma = getPrisma();
  const txn = await prisma.transaction.findUnique({ where: { txnCode } });
  if (!txn) throw new PaymentError("NOT_FOUND", "Transaction not found");
  if (txn.status !== "Created" && txn.status !== "Pending") {
    throw new PaymentError("CONFLICT", `Transaction is ${txn.status}`);
  }
  if (txn.expiredAt && txn.expiredAt <= new Date()) {
    throw new PaymentError("CONFLICT", "Transaction has expired");
  }
  const route = await getRoute(paymentMethod);
  if (!route) throw new PaymentError("VALIDATION_ERROR", "Unsupported payment method");

  // VietQR: rendered by Payment Hub; qr.service routes the receiving account itself.
  if (route.kind === "qr") {
    try {
      const res = await generateQr(txn.merchantId, txn.txnCode, {
        type: "VietQR",
        size: opts.qrSize ?? 300,
      });
      return {
        kind: "qr",
        paymentUrl: hostedPaymentUrl(txn.txnCode),
        qr: res.qr,
        partnerConfigId: res.routing?.partnerConfigId ?? txn.partnerConfigId ?? 0,
        connectorType: route.connectorType,
        fallbackUsed: res.routing?.fallbackUsed ?? false,
        attempts: res.routing?.attempts ?? [],
      };
    } catch (e) {
      if (e instanceof NoRouteError) throw noRouteToPaymentError(e);
      if (e instanceof QrError) throw new PaymentError(e.code, e.message, e.details);
      throw e;
    }
  }

  const def = await definitionForConnectorType(route.connectorType);
  if (!def) {
    throw new PaymentError("SERVICE_UNAVAILABLE", "Payment method is not available", {
      payment_method: paymentMethod,
      reason: "no_partner",
    });
  }

  // Nth payment URL of this transaction at this PSP — PSPs that need a unique order id per
  // request (MoMo) derive it from this.
  const attempt =
    (await prisma.transactionRawData.count({
      where: { transactionId: txn.id, endpoint: `${def.code}:pay`, direction: "Request" },
    })) + 1;

  let outcome;
  try {
    const plan = await planRoute(txn.merchantId, paymentMethod);
    outcome = await executeRoute(plan, async (partner) => {
      const resolved = await connectorFromPartnerConfig(partner);
      return resolved.connector.createTransaction({
        txnCode: txn.txnCode,
        amount: Number(txn.amount),
        currency: txn.currency,
        description: txn.description ?? `Thanh toan ${txn.txnCode}`,
        paymentMethod,
        returnUrl: resolved.callbackUrl ?? `${APP_URL}${def.returnPath}`,
        ipAddress: ipAddress ?? txn.ipAddress ?? "127.0.0.1",
        createdAt: new Date(),
        expiredAt: txn.expiredAt ?? undefined,
        attempt,
      });
    });
  } catch (e) {
    if (e instanceof NoRouteError) throw noRouteToPaymentError(e);
    // The PSP refused this transaction's input (e.g. MoMo amount limits) — not an outage.
    if (isBusinessError(e)) {
      throw new PaymentError((e as PaymentError).code, (e as Error).message);
    }
    throw e;
  }
  const { paymentUrl, partnerRequest, partnerResponse, partnerQr } = outcome.result;
  const partner = outcome.partner;
  const qrSize = opts.qrSize ?? 300;
  const qrPng = partnerQr ? await renderQrPng(partnerQr.content, qrSize) : null;

  const fromStatus = txn.status;
  const fallbackNote = outcome.fallbackUsed
    ? ` — fallback after ${outcome.attempts
        .filter((a) => !a.ok)
        .map((a) => `#${a.partnerConfigId}`)
        .join(", ")} failed`
    : "";
  // QA-6 #182: the PSP call above may take seconds — an IPN, the expiry job or an admin may have
  // finished the transaction meanwhile. Only a still open transaction moves (back) to Pending.
  const conflict = await prisma.$transaction(async (tx) => {
    const { count } = await tx.transaction.updateMany({
      where: { id: txn.id, status: { in: ["Created", "Pending"] } },
      data: { status: "Pending", paymentMethod, partnerConfigId: partner.id },
    });
    const now = count
      ? null
      : ((await tx.transaction.findUnique({ where: { id: txn.id }, select: { status: true } }))
          ?.status ?? "unknown");
    await tx.transactionLog.create({
      data: {
        transactionId: txn.id,
        event: now
          ? "payment_url_discarded"
          : fromStatus === "Created"
            ? "status_changed:pending"
            : "payment_url_regenerated",
        fromStatus: now ?? fromStatus,
        toStatus: now ?? "Pending",
        description: now
          ? `Payment URL of ${def.connectorType} "${partner.name}" (#${partner.id}) discarded — the transaction became ${now} while it was being created`
          : `Payment URL created via ${def.connectorType} "${partner.name}" (#${partner.id}, ${paymentMethod})${fallbackNote}`,
        createdBy: "system:payment",
      },
    });
    // Which partner config issued the link: an IPN of a superseded link is matched on it (#185)
    await tx.transactionRawData.create({
      data: {
        transactionId: txn.id,
        direction: "Request",
        source: "PaymentHub",
        endpoint: `${def.code}:pay`,
        headers: { partner_config_id: partner.id, payment_method: paymentMethod },
        body: partnerRequest as Prisma.InputJsonValue,
      },
    });
    if (partnerResponse) {
      await tx.transactionRawData.create({
        data: {
          transactionId: txn.id,
          direction: "Response",
          source: "Partner",
          endpoint: `${def.code}:pay`,
          body: partnerResponse as Prisma.InputJsonValue,
        },
      });
    }
    return now;
  });
  if (conflict) throw new PaymentError("CONFLICT", `Transaction is ${conflict}`);

  const qr =
    partnerQr && qrPng
      ? await savePartnerQr(txn.id, def.connectorType, partnerQr, qrPng, qrSize)
      : undefined;

  if (fromStatus === "Created") {
    void publishEvent("transaction.status_changed", {
      txnId: txn.id,
      merchantId: txn.merchantId,
      txnCode: txn.txnCode,
      fromStatus,
      toStatus: "Pending",
    }).catch(() => {});
  }

  return {
    kind: "redirect",
    paymentUrl,
    ...(qr ? { qr } : {}),
    partnerConfigId: partner.id,
    connectorType: def.connectorType,
    fallbackUsed: outcome.fallbackUsed,
    attempts: outcome.attempts,
  };
}

/**
 * Keep the wallet QR of the current payment URL in qr_codes (type PartnerQR): earlier ones of the
 * transaction are retired; the expiry job clears them once the transaction ends.
 */
async function savePartnerQr(
  transactionId: number,
  provider: string,
  qr: PartnerQr,
  png: Buffer,
  size: number,
): Promise<PartnerQrDto> {
  const prisma = getPrisma();
  const imageBase64 = png.toString("base64");
  const row = await prisma.$transaction(async (tx) => {
    await tx.qrCode.updateMany({
      where: { transactionId, qrType: "PartnerQR", isExpired: false },
      data: { isExpired: true, imageBase64: null },
    });
    return tx.qrCode.create({
      data: {
        transactionId,
        qrType: "PartnerQR",
        rawData: qr.content,
        imageBase64,
        size,
        expiresAt: qr.expiresAt ?? null,
      },
    });
  });
  return {
    qr_id: row.id,
    type: "PartnerQR",
    provider,
    size,
    raw_data: qr.content,
    image_base64: imageBase64,
    image_url: null,
    deeplink: qr.deeplink ?? null,
    transfer_note: null,
    bank: null,
    expires_at: qr.expiresAt?.toISOString() ?? null,
    created_at: row.createdAt.toISOString(),
  };
}

/** Find the request params the connector sent for a transaction (e.g. vnp_CreateDate). */
export async function getLatestPartnerRequest(
  transactionId: number,
  connectorCode: string,
): Promise<Record<string, string> | null> {
  const row = await getPrisma().transactionRawData.findFirst({
    where: { transactionId, endpoint: `${connectorCode}:pay`, direction: "Request" },
    orderBy: { id: "desc" },
  });
  return (row?.body as Record<string, string> | null) ?? null;
}

export type ApplyResult =
  | { kind: "applied"; status: "Success" | "Failed" }
  | { kind: "not_found" }
  | { kind: "amount_mismatch" }
  | { kind: "pending" }
  | { kind: "already_final"; status: string };

// ─── Which partner config does a PSP message belong to? (QA-6 #185) ───────────

export type PspMatch =
  | {
      kind: "match";
      connector: IConnector;
      partnerConfigId: number;
      /** Payment method of the link (known for links created since QA-6) */
      paymentMethod?: string;
    }
  | { kind: "invalid_signature" }
  /** The transaction never had a payment link at this connector */
  | { kind: "not_routed" };

const MAX_LINKS = 50;

/** Partner configs that issued a payment link of this transaction at `def`, newest first. */
async function linkConfigs(
  transactionId: number,
  def: ConnectorDefinition,
): Promise<{ id: number; paymentMethod?: string }[]> {
  const prisma = getPrisma();
  const rows = await prisma.transactionRawData.findMany({
    where: { transactionId, endpoint: `${def.code}:pay`, direction: "Request" },
    orderBy: { id: "desc" },
    take: MAX_LINKS,
    select: { headers: true },
  });
  const out = new Map<number, string | undefined>();
  let untagged = false;
  for (const r of rows) {
    const h = r.headers as { partner_config_id?: unknown; payment_method?: unknown } | null;
    if (typeof h?.partner_config_id === "number") {
      if (!out.has(h.partner_config_id)) {
        out.set(
          h.partner_config_id,
          typeof h.payment_method === "string" ? h.payment_method : undefined,
        );
      }
    } else untagged = true;
  }
  if (untagged) {
    // Link created before the config was recorded: any config of this connector may have issued it
    const all = await prisma.partnerConfig.findMany({
      where: { connectorType: def.connectorType },
      orderBy: { id: "asc" },
      take: MAX_LINKS,
      select: { id: true },
    });
    for (const c of all) if (!out.has(c.id)) out.set(c.id, undefined);
  }
  return [...out].map(([id, paymentMethod]) => ({ id, paymentMethod }));
}

/**
 * Find the partner config whose secrets verify a PSP message (IPN / callback / return URL) of a
 * transaction. The current config is tried first; then the configs that issued earlier links of
 * the same transaction — the customer may pay a link after switching to another method (or after
 * a fallback moved the transaction to another account). Configs the transaction never used are
 * never tried, so one PSP's secrets cannot confirm another PSP's payment.
 */
export async function matchPspMessage(
  code: string,
  txn: { id: number; partnerConfigId: number | null; paymentMethod?: string | null } | null,
  verify: (connector: IConnector) => boolean | Promise<boolean>,
): Promise<PspMatch> {
  const def = await definitionForCode(code);
  if (!def) throw new ConnectorUnavailableError(`Unknown connector: ${code}`);
  if (!txn) {
    // Unknown order: only tells a forged message from a misrouted one
    const { connector, partnerConfigId } = await resolveConnectorByCode(code);
    return (await verify(connector))
      ? { kind: "match", connector, partnerConfigId }
      : { kind: "invalid_signature" };
  }

  const prisma = getPrisma();
  let tried = false;
  let unavailable: ConnectorUnavailableError | undefined;
  const attempt = async (id: number, paymentMethod?: string): Promise<PspMatch | null> => {
    const pc = await prisma.partnerConfig.findUnique({ where: { id } });
    if (!pc || pc.connectorType !== def.connectorType) return null;
    let connector: IConnector;
    try {
      connector = (await connectorFromPartnerConfig(pc)).connector;
    } catch (e) {
      if (!(e instanceof ConnectorUnavailableError)) throw e;
      unavailable = e;
      return null;
    }
    tried = true;
    return (await verify(connector))
      ? { kind: "match", connector, partnerConfigId: id, paymentMethod }
      : null;
  };

  if (txn.partnerConfigId) {
    const m = await attempt(txn.partnerConfigId, txn.paymentMethod ?? undefined);
    if (m) return m;
  }
  for (const link of await linkConfigs(txn.id, def)) {
    if (link.id === txn.partnerConfigId) continue;
    const m = await attempt(link.id, link.paymentMethod);
    if (m) return m;
  }
  if (tried) return { kind: "invalid_signature" };
  // Nothing could be verified because a config of the transaction is unusable → let the PSP retry
  if (unavailable) throw unavailable;
  return { kind: "not_routed" };
}

/** Where a PSP result came from; `partnerConfigId` = the config whose secrets verified it. */
export interface ResultSource {
  endpoint: string;
  createdBy: string;
  partnerConfigId?: number;
  paymentMethod?: string;
}

/**
 * Money arrived for a transaction that is not waiting for it any more: after it expired / failed
 * (`late_payment`), or a second time (`duplicate_payment` — another PSP transaction or another
 * partner). Logged once per PSP transaction; needs reconciliation / a manual refund.
 */
async function recordUnexpectedPayment(
  txn: {
    id: number;
    status: string;
    partnerTxnId: string | null;
    partnerConfigId: number | null;
  },
  result: PaymentResult,
  source: ResultSource,
): Promise<void> {
  const late = txn.status === "Expired" || txn.status === "Failed";
  const paid = ["Success", "PartiallyRefunded", "Refunded"].includes(txn.status);
  const otherPartner =
    source.partnerConfigId !== undefined &&
    txn.partnerConfigId !== null &&
    source.partnerConfigId !== txn.partnerConfigId;
  const otherPayment =
    !!result.partnerTxnId && !!txn.partnerTxnId && result.partnerTxnId !== txn.partnerTxnId;
  if (!late && !(paid && (otherPartner || otherPayment))) return;

  const event = late ? "late_payment" : "duplicate_payment";
  const partner = source.partnerConfigId ? `, partner config #${source.partnerConfigId}` : "";
  const description = late
    ? `PSP reported success for a ${txn.status} transaction (partner txn ${result.partnerTxnId ?? "?"}${partner}) — needs reconciliation`
    : `Second payment of a ${txn.status} transaction (partner txn ${result.partnerTxnId ?? "?"}${partner}; already paid by ${txn.partnerTxnId ?? "?"}) — refund it at the partner`;
  const prisma = getPrisma();
  const known = await prisma.transactionLog.findFirst({
    where: { transactionId: txn.id, event, description },
    select: { id: true },
  });
  if (known) return;
  console.warn(`[payment] ${event} txn #${txn.id}: ${description}`);
  await prisma.transactionLog.create({
    data: {
      transactionId: txn.id,
      event,
      fromStatus: txn.status,
      toStatus: txn.status,
      description,
      rawData: result.partnerRaw as Prisma.InputJsonValue,
      createdBy: source.createdBy,
    },
  });
}

/**
 * Apply a signature-verified PSP result. Idempotent and race-safe: the status
 * update only happens while the transaction is still Pending (conditional UPDATE),
 * so concurrent IPN retries produce exactly one state change + log.
 *
 * A result of a superseded link (another partner config than the current one, #185): a success is
 * applied — the money is there — and the transaction is moved to the config that received it
 * (refunds and reconciliation go there); a failure is only recorded, the customer is paying
 * somewhere else.
 */
export async function applyPaymentResult(
  result: PaymentResult,
  source: ResultSource,
): Promise<ApplyResult> {
  const prisma = getPrisma();
  const txn = await prisma.transaction.findUnique({ where: { txnCode: result.txnCode } });
  if (!txn) return { kind: "not_found" };

  await prisma.transactionRawData.create({
    data: {
      transactionId: txn.id,
      direction: "Request",
      source: "Partner",
      endpoint: source.endpoint,
      body: result.partnerRaw as Prisma.InputJsonValue,
    },
  });

  // A paid amount must match; a failure is compared only when the PSP reports an amount
  // (ZaloPay's query omits it for unpaid orders).
  if ((result.outcome === "Success" || result.amount > 0) && Number(txn.amount) !== result.amount) {
    return { kind: "amount_mismatch" };
  }
  // Non-final PSP status (MoMo 1000/7000/9000…): recorded above, nothing to apply.
  if (result.outcome === "Pending") return { kind: "pending" };

  if (txn.status !== "Pending") {
    if (result.outcome === "Success") await recordUnexpectedPayment(txn, result, source);
    return { kind: "already_final", status: txn.status };
  }

  const superseded =
    source.partnerConfigId !== undefined &&
    txn.partnerConfigId !== null &&
    source.partnerConfigId !== txn.partnerConfigId;
  if (superseded && result.outcome !== "Success") return { kind: "pending" };

  const toStatus = result.outcome === "Success" ? "Success" : "Failed";
  const applied = await prisma.$transaction(async (tx) => {
    const { count } = await tx.transaction.updateMany({
      where: { id: txn.id, status: "Pending" },
      data: {
        status: toStatus,
        partnerTxnId: result.partnerTxnId ?? null,
        ...(toStatus === "Success" ? { paidAt: result.paidAt ?? new Date() } : {}),
        ...(superseded
          ? {
              partnerConfigId: source.partnerConfigId,
              ...(source.paymentMethod ? { paymentMethod: source.paymentMethod } : {}),
            }
          : {}),
        ...OUTBOX_PENDING, // payment.success / payment.failed webhook (P3.6)
      },
    });
    if (count === 0) return false;
    await tx.transactionLog.create({
      data: {
        transactionId: txn.id,
        event: `status_changed:${toStatus.toLowerCase()}`,
        fromStatus: "Pending",
        toStatus,
        description:
          toStatus === "Success"
            ? `Payment confirmed by PSP (partner txn ${result.partnerTxnId ?? "?"})${superseded ? ` on an earlier payment link of partner config #${source.partnerConfigId} (was #${txn.partnerConfigId})` : ""}`
            : `Payment failed: ${result.errorMessage ?? result.errorCode ?? "unknown"}`,
        rawData: result.partnerRaw as Prisma.InputJsonValue,
        createdBy: source.createdBy,
      },
    });
    return true;
  });

  if (!applied) {
    const fresh = await prisma.transaction.findUnique({ where: { id: txn.id } });
    if (fresh && result.outcome === "Success") {
      await recordUnexpectedPayment(fresh, result, source);
    }
    return { kind: "already_final", status: fresh?.status ?? "Unknown" };
  }

  void publishEvent("transaction.status_changed", {
    txnId: txn.id,
    merchantId: txn.merchantId,
    txnCode: txn.txnCode,
    fromStatus: "Pending",
    toStatus,
  }).catch(() => {});
  dispatchSoon(txn.id);
  // P7.3: notification center (+ suspicious-IP tracking for failures)
  void notifyPaymentResult({
    id: txn.id,
    txnCode: txn.txnCode,
    merchantId: txn.merchantId,
    amount: Number(txn.amount),
    status: toStatus,
    error: result.errorMessage ?? result.errorCode ?? null,
    ipAddress: txn.ipAddress,
  });

  return { kind: "applied", status: toStatus };
}

export { resolveConnectorByCode };

export type SyncOutcome =
  | { kind: "applied"; status: "Success" | "Failed" }
  | { kind: "pending" | "unknown"; responseCode: string }
  | { kind: "skipped"; reason: string }
  | { kind: "already_final"; status: string }
  | { kind: "amount_mismatch" };

/**
 * Ask the PSP for the status of a Pending transaction (server-to-server query) and apply a final
 * answer through applyPaymentResult — same idempotent conditional update as the IPN. Used by the
 * worker for transactions whose IPN is late or lost, and by the MoMo return page so the merchant's
 * return_url carries the real status. Only for connectors with `statusSync` (MoMo, ZaloPay).
 */
export async function syncPaymentStatus(
  txn: { id: number; txnCode: string; status: string; partnerConfigId: number | null },
  createdBy: string,
): Promise<SyncOutcome> {
  if (txn.status !== "Pending") return { kind: "already_final", status: txn.status };
  if (!txn.partnerConfigId) return { kind: "skipped", reason: "no_partner" };
  const prisma = getPrisma();
  const pc = await prisma.partnerConfig.findUnique({ where: { id: txn.partnerConfigId } });
  const def = pc ? await definitionForConnectorType(pc.connectorType) : undefined;
  if (!pc || !def?.statusSync) return { kind: "skipped", reason: "not_supported" };

  const sent = await getLatestPartnerRequest(txn.id, def.code);
  if (!sent) return { kind: "skipped", reason: "no_partner_request" };
  const { connector } = await connectorFromPartnerConfig(pc);
  const status = await connector.getStatus({
    txnCode: txn.txnCode,
    partnerOrderId: sent.orderId ?? sent.app_trans_id,
    transactionDate: sent.vnp_CreateDate ?? "",
    ipAddress: "127.0.0.1",
  });
  if (!status.signatureValid || (status.outcome !== "Success" && status.outcome !== "Failed")) {
    return {
      kind: status.outcome === "Pending" ? "pending" : "unknown",
      responseCode: status.responseCode,
    };
  }
  const raw: Record<string, string> = {};
  for (const [k, v] of Object.entries((status.partnerRaw ?? {}) as Record<string, unknown>)) {
    if (v !== undefined && v !== null && typeof v !== "object") raw[k] = String(v);
  }
  const result = await connector.processResult(raw);
  if (result.txnCode !== txn.txnCode || result.outcome !== status.outcome) {
    return { kind: "unknown", responseCode: status.responseCode };
  }
  const applied = await applyPaymentResult(result, {
    endpoint: `${def.code}:query`,
    createdBy,
    partnerConfigId: pc.id,
  });
  if (applied.kind === "applied") return { kind: "applied", status: applied.status };
  if (applied.kind === "already_final") return applied;
  if (applied.kind === "amount_mismatch") return applied;
  if (applied.kind === "pending") return { kind: "pending", responseCode: status.responseCode };
  return { kind: "skipped", reason: "not_found" };
}
