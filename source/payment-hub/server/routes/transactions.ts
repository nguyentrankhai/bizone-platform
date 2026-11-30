import { clientIp } from "@/lib/client-ip";
import { z } from "zod";
import type { NextRequest } from "next/server";
import { verifyApiRequest, ApiAuthError } from "@/server/middleware/apiAuth";
import {
  IDEMPOTENCY_KEY_MAX,
  claimIdempotency,
  completeIdempotency,
  idempotencyKeyOf,
  releaseIdempotency,
  settleIdempotency,
  requestFingerprint,
} from "@/server/middleware/idempotency";
import { requireAdmin } from "@/server/middleware/adminAuth";
import { isInfraError } from "@/server/middleware/degrade";
import { getPrisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { isTxnStatus } from "@/server/services/stateMachine";
import {
  createTransaction,
  findMerchantTxnCode,
  getTransactionById,
  getTransactionByCode,
  getTransactionByMerchantTxnId,
  listTransactions,
  type ListTransactionsInput,
} from "@/server/services/transaction.service";
import {
  PaymentError,
  initiatePayment,
  type InitiatedPayment,
  hostedPaymentUrl,
} from "@/server/services/payment.service";
import {
  listRefundsForMerchant,
  toRefundView,
  type RefundWithTxn,
} from "@/server/services/refund.service";
import type { ArchivedRefund } from "@/server/services/archive.service";
import { amountError, expiryError } from "@/services/routing/routeMap";
import { getRoute } from "@/services/routing/routes";
import { availableMethods, planRoute } from "@/services/routing/routeEngine";
import { QR_SIZES, type QrSize } from "@/services/qr/vietqr";

// ─── Validators ───────────────────────────────────────────────────────────────

const createTxnSchema = z
  .object({
    /** Required and unique per merchant (API-Design §5.1) — duplicates → 409 CONFLICT */
    merchant_txn_id: z.string().trim().min(1, "merchant_txn_id is required").max(255),
    amount: z.number().int().positive("Amount must be positive"),
    currency: z.string().length(3).default("VND"),
    description: z.string().max(500).optional(),
    return_url: z.url({ protocol: /^https?$/, error: "Invalid return_url" }).optional(),
    webhook_url: z.url({ protocol: /^https?$/, error: "Invalid webhook_url" }).optional(),
    customer_name: z.string().max(255).optional(),
    customer_email: z.string().email().optional(),
    customer_phone: z.string().max(50).optional(),
    metadata: z.record(z.string(), z.unknown()).optional(),
    expiry_minutes: z.number().int().min(1).max(1440).default(15),
    /**
     * Optional (services/routing/routeMap.ts + methods of connector plugins, P7.1). Redirect
     * methods → payment_url = PSP URL; `vietqr` → response carries `qr_code`, payment_url = hosted
     * QR page. Omit / null → hosted page where the customer picks among the available methods.
     */
    payment_method: z
      .string()
      .max(50)
      .refine(async (m) => !!(await getRoute(m)), "Unsupported payment_method")
      .nullish(),
    qr_size: z
      .number()
      .int()
      .refine((n) => (QR_SIZES as readonly number[]).includes(n), "qr_size must be 200, 300 or 500")
      .optional(),
    customer_ip: z.string().max(45).optional(),
  })
  .superRefine(async (v, ctx) => {
    const route = v.payment_method ? await getRoute(v.payment_method) : undefined;
    if (!route) return;
    // PSP amount limits (e.g. MoMo 1 000 – 50 000 000 ₫) — reject before creating the transaction
    const msg = amountError(route, v.amount);
    if (msg) ctx.addIssue({ code: "custom", path: ["amount"], message: msg });
    // PSP minimum order lifetime (ZaloPay ≥ 5 minutes)
    const exp = expiryError(route, v.expiry_minutes);
    if (exp) ctx.addIssue({ code: "custom", path: ["expiry_minutes"], message: exp });
  });

// ─── Helpers ──────────────────────────────────────────────────────────────────

function ok(data: unknown, status = 200): Response {
  return Response.json({ success: true, data }, { status });
}

function err(code: string, message: string, status: number, details?: unknown): Response {
  return Response.json({ success: false, error: { code, message, details } }, { status });
}

function getClientIp(req: NextRequest): string | undefined {
  return clientIp(req.headers);
}

async function readBody(req: NextRequest): Promise<string> {
  return req.text();
}

// ─── POST /api/v1/transactions ────────────────────────────────────────────────

export async function handleCreateTransaction(req: NextRequest): Promise<Response> {
  const rawBody = await readBody(req);

  let merchant;
  try {
    merchant = await verifyApiRequest(req, rawBody);
  } catch (e) {
    if (e instanceof ApiAuthError) return err(e.code, e.message, e.status);
    throw e;
  }

  let body: unknown;
  try {
    body = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    return err("VALIDATION_ERROR", "Invalid JSON body", 400);
  }

  const parsed = await createTxnSchema.safeParseAsync(body);
  if (!parsed.success) {
    return err("VALIDATION_ERROR", "Validation failed", 400, parsed.error.flatten().fieldErrors);
  }
  const input = parsed.data;

  // Idempotency (API-Design §4): one claim per key — concurrent duplicates get 409, later
  // duplicates replay the stored response. The claim is released when nothing was created.
  const idempotencyKey = idempotencyKeyOf(req);
  if (idempotencyKey && idempotencyKey.length > IDEMPOTENCY_KEY_MAX) {
    return err(
      "VALIDATION_ERROR",
      `Idempotency-Key must be at most ${IDEMPOTENCY_KEY_MAX} characters`,
      400,
    );
  }
  const url = new URL(req.url);
  const fp = requestFingerprint("POST", url.pathname + url.search, rawBody);
  if (idempotencyKey) {
    let claim: Awaited<ReturnType<typeof claimIdempotency>>;
    try {
      claim = await claimIdempotency("txn", merchant.merchantId, idempotencyKey, fp);
    } catch (e) {
      if (!isInfraError(e)) throw e;
      // P7.5 graceful degradation: Redis down → create without the idempotency cache. A retry
      // cannot create a second transaction (unique merchant_txn_id → 409 CONFLICT), it just
      // gets the 409 instead of the replayed 201.
      console.warn(
        `[degraded] idempotency unavailable (${(e as Error).message}) — unique merchant_txn_id only`,
      );
      return createUnguarded(req, input, merchant, idempotencyKey);
    }
    if (claim.kind === "replay") return replay(claim.response, claim.status);
    if (claim.kind === "in_progress")
      return err("CONFLICT", "A request with this Idempotency-Key is still being processed", 409);
    if (claim.kind === "mismatch")
      return err("CONFLICT", "Idempotency-Key was already used for a different request", 409);
  }

  let result: CreateResult;
  try {
    result = await createAndInitiate(req, input, merchant, idempotencyKey);
  } catch (e) {
    if (idempotencyKey) {
      await settleIdempotency(() => releaseIdempotency("txn", merchant.merchantId, idempotencyKey));
    }
    throw e;
  }
  if (idempotencyKey) {
    const r = result;
    await settleIdempotency(() =>
      r.ok
        ? completeIdempotency("txn", merchant.merchantId, idempotencyKey, fp, 201, r.data)
        : releaseIdempotency("txn", merchant.merchantId, idempotencyKey),
    );
  }
  return result.ok ? ok(result.data, 201) : result.response;
}

async function createUnguarded(
  req: NextRequest,
  input: z.infer<typeof createTxnSchema>,
  merchant: { merchantId: number; apiKeyId: number },
  idempotencyKey: string,
): Promise<Response> {
  const result = await createAndInitiate(req, input, merchant, idempotencyKey);
  if (!result.ok) return result.response;
  const res = ok(result.data, 201);
  res.headers.set("Idempotency-Status", "unavailable");
  return res;
}

/** Replayed idempotent response — same body as the first call, flagged for the merchant */
function replay(data: unknown, status: number): Response {
  return Response.json(
    { success: true, data },
    { status: status === 201 ? 200 : status, headers: { "Idempotent-Replayed": "true" } },
  );
}

function isUniqueViolation(e: unknown): boolean {
  return typeof e === "object" && e !== null && (e as { code?: string }).code === "P2002";
}

type CreateResult = { ok: true; data: unknown } | { ok: false; response: Response };

async function createAndInitiate(
  req: NextRequest,
  input: z.infer<typeof createTxnSchema>,
  merchant: { merchantId: number; apiKeyId: number },
  idempotencyKey: string | undefined,
): Promise<CreateResult> {
  const duplicate = await findMerchantTxnCode(input.merchant_txn_id, merchant.merchantId);
  if (duplicate) return { ok: false, response: duplicateTxn(input.merchant_txn_id, duplicate) };

  // Fail fast when the Route Engine has no partner for the requested method (before
  // creating the transaction). Other methods keep working — tell the merchant which.
  if (input.payment_method) {
    const plan = await planRoute(merchant.merchantId, input.payment_method);
    if (plan.candidates.length === 0) {
      return {
        ok: false,
        response: err("SERVICE_UNAVAILABLE", "Payment method is not available", 503, {
          payment_method: input.payment_method,
          skipped: plan.skipped.map((x) => ({
            partner_config_id: x.partnerConfigId,
            reason: x.reason,
          })),
          available_methods: await availableMethods(merchant.merchantId, input.amount),
        }),
      };
    }
  }

  let txn;
  try {
    txn = await createTransaction(
      {
        merchantTxnId: input.merchant_txn_id,
        amount: input.amount,
        currency: input.currency,
        description: input.description,
        returnUrl: input.return_url,
        webhookUrl: input.webhook_url,
        customerName: input.customer_name,
        customerEmail: input.customer_email,
        customerPhone: input.customer_phone,
        metadata: input.metadata,
        idempotencyKey,
        expiryMinutes: input.expiry_minutes,
        ipAddress: getClientIp(req),
      },
      merchant.merchantId,
      merchant.apiKeyId,
    );
  } catch (e) {
    // Lost a race with a concurrent request carrying the same merchant_txn_id
    if (!isUniqueViolation(e)) throw e;
    const other = await findMerchantTxnCode(input.merchant_txn_id, merchant.merchantId);
    return { ok: false, response: duplicateTxn(input.merchant_txn_id, other ?? undefined) };
  }

  let paymentUrl = txn.paymentUrl;
  let status: string = txn.status;
  let initiated: InitiatedPayment | undefined;
  let paymentError: { code: string; message: string; details?: unknown } | undefined;
  if (input.payment_method) {
    try {
      initiated = await initiatePayment(
        txn.txnCode,
        input.payment_method,
        input.customer_ip ?? getClientIp(req),
        { qrSize: input.qr_size as QrSize | undefined },
      );
      paymentUrl = initiated.paymentUrl;
      status = "Pending";
    } catch (e) {
      // Every partner failed between the check above and now — or Redis / the database did
      // (#191). The transaction exists: answer 201 with its hosted page, where the customer can
      // still pay, instead of an error that makes the merchant create it again.
      if (e instanceof PaymentError) {
        paymentError = { code: e.code, message: e.message, details: e.details };
      } else if (isInfraError(e)) {
        paymentError = {
          code: "SERVICE_UNAVAILABLE",
          message: "Payment could not be started — use payment_url",
        };
      } else throw e;
      console.error(
        `[transactions] initiatePayment failed for ${txn.txnCode}: ${e instanceof Error ? e.message : e}`,
      );
    }
  }

  const qr = initiated?.qr;
  const response = {
    transaction_id: txn.id,
    txn_code: txn.txnCode,
    merchant_txn_id: txn.merchantTxnId,
    status,
    amount: txn.amount.toString(),
    currency: txn.currency,
    payment_method: input.payment_method ?? null,
    partner: initiated?.connectorType ?? null,
    payment_url: paymentUrl,
    qr_code: qr
      ? {
          qr_id: qr.qr_id,
          type: qr.type,
          size: qr.size,
          image_base64: qr.image_base64,
          image_url: qr.image_url,
          raw_data: qr.raw_data,
          transfer_note: qr.transfer_note,
          bank: qr.bank,
          // PartnerQR (MoMo): wallet app QR content + deeplink; null for VietQR
          provider: "provider" in qr ? qr.provider : "VietQR",
          deeplink: "deeplink" in qr ? qr.deeplink : null,
          expires_at: qr.expires_at,
        }
      : null,
    ...(initiated?.fallbackUsed ? { fallback_used: true } : {}),
    ...(paymentError ? { payment_error: paymentError } : {}),
    expired_at: txn.expiredAt?.toISOString(),
    created_at: txn.createdAt.toISOString(),
  };

  // P7.2 transaction log: the merchant API call that created the transaction (request + answer).
  // The QR image is left out (large, rebuilt from qr_codes); nothing secret is in either body.
  await getPrisma()
    .transactionRawData.createMany({
      data: [
        {
          transactionId: txn.id,
          direction: "Request",
          source: "Merchant",
          endpoint: "POST /api/v1/transactions",
          headers: {
            "x-api-key-id": String(merchant.apiKeyId ?? ""),
            "idempotency-key": idempotencyKey ?? "",
          },
          body: input as Prisma.InputJsonValue,
        },
        {
          transactionId: txn.id,
          direction: "Response",
          source: "PaymentHub",
          endpoint: "POST /api/v1/transactions",
          httpStatus: 201,
          body: {
            ...response,
            qr_code: qr ? { ...response.qr_code, image_base64: "(omitted)" } : null,
          } as Prisma.InputJsonValue,
        },
      ],
    })
    .catch((e: unknown) =>
      console.error(
        `[transactions] raw data not stored for ${txn.txnCode}: ${e instanceof Error ? e.message : e}`,
      ),
    );

  return { ok: true, data: response };
}

function duplicateTxn(merchantTxnId: string, txnCode?: string): Response {
  return err("CONFLICT", "merchant_txn_id already exists for this merchant", 409, {
    merchant_txn_id: merchantTxnId,
    txn_code: txnCode ?? null,
    // Lets a merchant that never got the 201 (timeout, outage) continue the same payment (#191)
    payment_url: txnCode ? hostedPaymentUrl(txnCode) : null,
  });
}

// ─── GET /api/v1/transactions/[id] ────────────────────────────────────────────

export async function handleGetTransaction(req: NextRequest, id: string): Promise<Response> {
  let merchant;
  try {
    merchant = await verifyApiRequest(req, "");
  } catch (e) {
    if (e instanceof ApiAuthError) return err(e.code, e.message, e.status);
    throw e;
  }

  // id can be numeric id OR txn_code
  let txn;
  const numId = parseInt(id, 10);
  if (!isNaN(numId)) {
    txn = await getTransactionById(numId, merchant.merchantId);
  } else {
    txn = await getTransactionByCode(id, merchant.merchantId);
  }

  if (!txn) return err("NOT_FOUND", "Transaction not found", 404);

  return ok(await withRefunds(txn));
}

// ─── GET /api/v1/transactions/merchant/[merchant_txn_id] ─────────────────────

export async function handleGetByMerchantTxnId(
  req: NextRequest,
  merchantTxnId: string,
): Promise<Response> {
  let merchant;
  try {
    merchant = await verifyApiRequest(req, "");
  } catch (e) {
    if (e instanceof ApiAuthError) return err(e.code, e.message, e.status);
    throw e;
  }

  const txn = await getTransactionByMerchantTxnId(merchantTxnId, merchant.merchantId);
  if (!txn) return err("NOT_FOUND", "Transaction not found", 404);

  return ok(await withRefunds(txn));
}

// ─── GET /api/v1/transactions ─────────────────────────────────────────────────
// Merchant (X-Api-Key + HMAC) → own transactions only.
// Admin (Keycloak JWT via proxy.ts) → role payhub-admin | payhub-viewer, scoped by merchant_id claim.

function parsePositiveInt(value: string | null, fallback: number): number {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : fallback;
}

export async function handleListTransactions(req: NextRequest): Promise<Response> {
  let merchantId: number | undefined;
  if (req.headers.has("x-api-key")) {
    try {
      merchantId = (await verifyApiRequest(req, "")).merchantId;
    } catch (e) {
      if (e instanceof ApiAuthError) return err(e.code, e.message, e.status);
      throw e;
    }
  } else {
    const auth = requireAdmin(req);
    if (auth instanceof Response) return auth;
    merchantId = auth.merchantId;
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const input: ListTransactionsInput = {
    page: parsePositiveInt(searchParams.get("page"), 1),
    limit: Math.min(parsePositiveInt(searchParams.get("limit"), 20), 100),
    status: status && isTxnStatus(status) ? status : undefined,
    dateFrom: searchParams.get("date_from") ?? undefined,
    dateTo: searchParams.get("date_to") ?? undefined,
    search: searchParams.get("search") ?? undefined,
    merchantId,
  };

  const result = await listTransactions(input);
  return ok(result);
}

// ─── Serialize ────────────────────────────────────────────────────────────────

/** Transaction + its refund history (P5.3) — how a merchant follows an asynchronous refund. */
async function withRefunds(
  txn: Parameters<typeof serializeTxnFull>[0] & {
    id: number;
    archived?: true;
    archivedRefunds?: ArchivedRefund[];
    txnCode?: string;
    currency?: string;
  },
) {
  // P7.4: an archived transaction keeps its refunds in `history` (rows were moved)
  if (txn.archived) {
    const { archivedRefunds = [], ...rest } = txn;
    return {
      ...serializeTxnFull(rest),
      refunds: archivedRefunds.map((r) =>
        toRefundView({
          ...(r as unknown as RefundWithTxn),
          amount: r.amount as unknown as RefundWithTxn["amount"],
          processedAt: r.processedAt ? new Date(String(r.processedAt)) : null,
          createdAt: new Date(String(r.createdAt)),
          transaction: { txnCode: String(txn.txnCode), currency: String(txn.currency ?? "VND") },
        }),
      ),
    };
  }
  return { ...serializeTxnFull(txn), refunds: await listRefundsForMerchant(txn.id) };
}

function serializeTxnFull(txn: {
  amount: { toString(): string };
  refundedAmount: { toString(): string };
  logs?: { id: bigint; [k: string]: unknown }[];
  [k: string]: unknown;
}) {
  return {
    ...txn,
    amount: txn.amount.toString(),
    refundedAmount: txn.refundedAmount.toString(),
    logs: txn.logs?.map((l) => ({ ...l, id: l.id.toString() })),
  };
}
