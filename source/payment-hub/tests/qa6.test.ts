import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PaymentResult } from "@/services/connectors/types";

// ─── Mocks ────────────────────────────────────────────────────────────────────

const db = vi.hoisted(() => ({
  transaction: { findUnique: vi.fn(), updateMany: vi.fn() },
  transactionRawData: { findMany: vi.fn(), create: vi.fn() },
  transactionLog: { create: vi.fn(), findFirst: vi.fn(), groupBy: vi.fn() },
  partnerConfig: { findUnique: vi.fn(), findMany: vi.fn() },
  auditLog: { create: vi.fn(), groupBy: vi.fn() },
  $transaction: vi.fn(),
}));
const registry = vi.hoisted(() => ({ connectorFromPartnerConfig: vi.fn() }));
const idem = vi.hoisted(() => ({ claim: vi.fn(), complete: vi.fn(), release: vi.fn() }));
const svc = vi.hoisted(() => ({ requestRefund: vi.fn() }));

vi.mock("@/lib/prisma", () => ({ getPrisma: () => db }));
vi.mock("@/lib/events", () => ({ publishEvent: vi.fn(async () => {}) }));
vi.mock("@/services/notification/sender", () => ({
  notify: vi.fn(),
  notifyPaymentResult: vi.fn(),
  getSetting: vi.fn(),
}));
vi.mock("@/server/services/webhook.service", async (orig) => ({
  ...(await orig<typeof import("@/server/services/webhook.service")>()),
  dispatchSoon: vi.fn(),
}));
vi.mock("@/services/connectors/registry", async (orig) => ({
  ...(await orig<typeof import("@/services/connectors/registry")>()),
  definitionForCode: async (code: string) => ({ code, connectorType: "VNPay" }),
  connectorFromPartnerConfig: registry.connectorFromPartnerConfig,
}));
vi.mock("@/server/middleware/apiAuth", () => ({
  ApiAuthError: class extends Error {},
  verifyApiRequest: vi.fn(async () => ({ merchantId: 7, apiKeyId: 3 })),
}));
vi.mock("@/lib/rate-limit", () => ({ rateLimit: vi.fn(async () => ({ allowed: true })) }));
vi.mock("@/server/middleware/idempotency", async (orig) => ({
  ...(await orig<typeof import("@/server/middleware/idempotency")>()),
  claimIdempotency: idem.claim,
  completeIdempotency: idem.complete,
  releaseIdempotency: idem.release,
}));
vi.mock("@/server/services/refund.service", async (orig) => ({
  ...(await orig<typeof import("@/server/services/refund.service")>()),
  requestRefund: svc.requestRefund,
}));

const { applyPaymentResult, matchPspMessage } = await import("@/server/services/payment.service");
const { ConnectorUnavailableError } = await import("@/services/connectors/registry");
const { handleMerchantRefund } = await import("@/server/routes/refund");
const { outcomeOf, RefundError } = await import("@/server/services/refund.service");
const { SandboxError } = await import("@/services/connectors/sandbox");
const { claimTime, deliveryDone } = await import("@/server/services/webhook.service");
const { QueueUnavailableError, addJob, withQueueTimeout } =
  await import("@/services/queue/connection");
const { withLock } = await import("@/lib/redis");
const { dailyTasks, taskSchedules } = await import("@/services/queue/maintenance");
const { staleTasks } = await import("@/server/services/health.service");
const { drainAlerts, emptyState, queueAlerts } = await import("@/lib/uptime");
const { respond } = await import("@/server/routes/plugin-ipn");
const { parseManifest } = await import("@/services/connectors/manifest");
const { summarizeHealth } = await import("@/server/services/connector.service");
const { withAudit } = await import("@/services/audit/logger");
const { auditOptions } = await import("@/server/services/audit.service");

beforeEach(() => {
  vi.resetAllMocks();
  db.$transaction.mockImplementation(async (fn: (tx: typeof db) => unknown) => fn(db));
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

// ─── #185 — which partner config does a PSP message belong to? ────────────────

const pc = (id: number, connectorType = "VNPay") => ({ id, connectorType });

describe("matchPspMessage (#185)", () => {
  beforeEach(() => {
    db.partnerConfig.findUnique.mockImplementation(async ({ where }: { where: { id: number } }) =>
      where.id === 2 ? pc(2, "VietQR") : pc(where.id),
    );
    registry.connectorFromPartnerConfig.mockImplementation(async (c: { id: number }) => ({
      connector: { id: c.id },
      partnerConfigId: c.id,
    }));
  });
  const signedBy = (id: number) => (c: unknown) => (c as { id: number }).id === id;
  const links = (...headers: unknown[]) =>
    db.transactionRawData.findMany.mockResolvedValue(headers.map((h) => ({ headers: h })));

  it("uses the current config without looking at earlier links", async () => {
    const m = await matchPspMessage(
      "vnpay",
      { id: 1, partnerConfigId: 5, paymentMethod: "vnpay_qr" },
      signedBy(5),
    );
    expect(m).toMatchObject({ kind: "match", partnerConfigId: 5, paymentMethod: "vnpay_qr" });
    expect(db.transactionRawData.findMany).not.toHaveBeenCalled();
  });

  it("finds the config of an earlier link after the customer switched method", async () => {
    links({ partner_config_id: 9, payment_method: "vnpay_card" });
    const m = await matchPspMessage("vnpay", { id: 1, partnerConfigId: 2 }, signedBy(9));
    expect(m).toMatchObject({ kind: "match", partnerConfigId: 9, paymentMethod: "vnpay_card" });
  });

  it("never tries a config the transaction did not use", async () => {
    links({ partner_config_id: 9 });
    const m = await matchPspMessage("vnpay", { id: 1, partnerConfigId: 2 }, signedBy(8));
    expect(m.kind).toBe("invalid_signature");
    links();
    const n = await matchPspMessage("vnpay", { id: 1, partnerConfigId: 2 }, () => true);
    expect(n.kind).toBe("not_routed");
  });

  it("links created before the config was recorded: any config of that connector", async () => {
    links(null);
    db.partnerConfig.findMany.mockResolvedValue([{ id: 3 }, { id: 4 }]);
    const m = await matchPspMessage("vnpay", { id: 1, partnerConfigId: 2 }, signedBy(4));
    expect(m).toMatchObject({ kind: "match", partnerConfigId: 4 });
  });

  it("an unusable config lets the PSP retry instead of answering 'not found'", async () => {
    links({ partner_config_id: 9 });
    registry.connectorFromPartnerConfig.mockRejectedValue(new ConnectorUnavailableError("x"));
    await expect(
      matchPspMessage("vnpay", { id: 1, partnerConfigId: 9 }, () => true),
    ).rejects.toBeInstanceOf(ConnectorUnavailableError);
  });
});

describe("applyPaymentResult: earlier links and unexpected money (#185)", () => {
  const txn = (over: object = {}) => ({
    id: 1,
    txnCode: "TXN-1",
    merchantId: 7,
    amount: 50_000,
    status: "Pending",
    partnerConfigId: 2,
    partnerTxnId: null,
    ...over,
  });
  const result = (over: Partial<PaymentResult> = {}): PaymentResult => ({
    txnCode: "TXN-1",
    outcome: "Success",
    amount: 50_000,
    partnerTxnId: "P1",
    partnerRaw: {},
    ...over,
  });
  const src = { endpoint: "/api/ipn/x", createdBy: "t", partnerConfigId: 9, paymentMethod: "m" };

  it("applies a success of an earlier link and moves the transaction to that config", async () => {
    db.transaction.findUnique.mockResolvedValue(txn());
    db.transaction.updateMany.mockResolvedValue({ count: 1 });
    expect(await applyPaymentResult(result(), src)).toEqual({ kind: "applied", status: "Success" });
    const { where, data } = db.transaction.updateMany.mock.calls[0]![0];
    expect(where).toEqual({ id: 1, status: "Pending" });
    expect(data).toMatchObject({ status: "Success", partnerConfigId: 9, paymentMethod: "m" });
  });

  it("a failure of an earlier link does not fail the transaction", async () => {
    db.transaction.findUnique.mockResolvedValue(txn());
    expect(await applyPaymentResult(result({ outcome: "Failed", amount: 0 }), src)).toEqual({
      kind: "pending",
    });
    expect(db.transaction.updateMany).not.toHaveBeenCalled();
    expect(db.transactionRawData.create).toHaveBeenCalled(); // but it is recorded
  });

  it("a second payment is logged once as duplicate_payment", async () => {
    db.transaction.findUnique.mockResolvedValue(txn({ status: "Success", partnerTxnId: "P0" }));
    db.transactionLog.findFirst.mockResolvedValue(null);
    expect((await applyPaymentResult(result(), src)).kind).toBe("already_final");
    expect(db.transactionLog.create.mock.calls[0]![0].data.event).toBe("duplicate_payment");
    db.transactionLog.create.mockClear();
    db.transactionLog.findFirst.mockResolvedValue({ id: 1 });
    await applyPaymentResult(result(), src);
    expect(db.transactionLog.create).not.toHaveBeenCalled();
  });

  it("the same IPN again is not a duplicate payment", async () => {
    db.transaction.findUnique.mockResolvedValue(
      txn({ status: "Success", partnerTxnId: "P1", partnerConfigId: 9 }),
    );
    await applyPaymentResult(result(), src);
    expect(db.transactionLog.create).not.toHaveBeenCalled();
  });
});

// ─── #183 / #191 — idempotency after the money decision ───────────────────────

describe("refund route when Redis fails after the refund (#183)", () => {
  const req = () =>
    new NextRequest("http://localhost/api/v1/transactions/TXN-1/refund", {
      method: "POST",
      headers: { "content-type": "application/json", "Idempotency-Key": "k1" },
      body: JSON.stringify({ amount: 10_000, reason: "Khách trả hàng" }),
    });
  const outcome = (status: string, over: object = {}) => ({
    refund: { id: 1, refund_code: "REF-1", status },
    transaction: { transaction_id: "TXN-1" },
    ...over,
  });
  beforeEach(() => idem.claim.mockResolvedValue({ kind: "claimed" }));

  it("answers 200 and keeps the key", async () => {
    svc.requestRefund.mockResolvedValue(outcome("Completed"));
    idem.complete.mockRejectedValue(new Error("Command timed out"));
    const res = await handleMerchantRefund(req(), "TXN-1");
    expect(res.status).toBe(200);
    expect(idem.release).not.toHaveBeenCalled();
    expect(svc.requestRefund.mock.calls[0]![2].idempotency).toMatchObject({ key: "k1" });
  });

  it("marks a replay from the database and does not leak the flag into the body", async () => {
    svc.requestRefund.mockResolvedValue(outcome("Completed", { replayed: true }));
    const res = await handleMerchantRefund(req(), "TXN-1");
    expect(res.headers.get("Idempotent-Replayed")).toBe("true");
    expect(JSON.stringify(await res.json())).not.toContain("replayed");
  });

  it("a business error stays a business error when the release fails", async () => {
    svc.requestRefund.mockRejectedValue(new RefundError("REFUND_AMOUNT_EXCEEDED", "quá số tiền"));
    idem.release.mockRejectedValue(new Error("Stream isn't writeable"));
    expect((await handleMerchantRefund(req(), "TXN-1")).status).toBe(422);
  });
});

describe("refund outcome of a plugin call that was never sent (#193)", () => {
  it("busy / unavailable free the reservation, a timeout stays Processing", () => {
    for (const kind of ["busy", "unavailable"] as const) {
      expect(outcomeOf(undefined, new SandboxError("x", undefined, kind), "P")).toMatchObject({
        kind: "failed",
        responseCode: "NOT_SENT",
      });
    }
    for (const kind of ["timeout", "crashed"] as const) {
      expect(outcomeOf(undefined, new SandboxError("x", undefined, kind), "P").kind).toBe(
        "processing",
      );
    }
  });
});

// ─── #184 — webhook delivery confirmation, queue producers ────────────────────

describe("webhook outbox (#184)", () => {
  it("is done after a success or a failure with no retry planned", () => {
    const retry = { status: "Failed", nextRetryAt: new Date() };
    expect(deliveryDone([])).toBe(false);
    expect(deliveryDone([retry])).toBe(false);
    expect(deliveryDone([retry, { status: "Success", nextRetryAt: null }])).toBe(true);
    expect(deliveryDone([retry, { status: "Failed", nextRetryAt: null }])).toBe(true);
  });

  it("a claim is stored and compared in whole seconds (DATETIME(0))", () => {
    expect(claimTime(1_764_500_000_987).getTime()).toBe(1_764_500_000_000);
  });

  it("a producer fails instead of waiting for Redis", async () => {
    await expect(
      withQueueTimeout("q", () => new Promise<never>(() => {}), 20),
    ).rejects.toBeInstanceOf(QueueUnavailableError);
    const queue = { name: "q", add: async () => Promise.reject(new Error("closed")) };
    await expect(
      addJob(queue as unknown as Parameters<typeof addJob>[0], "n", {}, { jobId: "1" }),
    ).rejects.toThrow(/Queue q unavailable: closed/);
  });
});

// ─── #196 — locks and schedules ───────────────────────────────────────────────

describe("periodic jobs (#196)", () => {
  it("a lock is a short lease renewed while the task runs, then released", async () => {
    const calls: string[] = [];
    const redis = {
      set: vi.fn().mockResolvedValue("OK"),
      eval: vi.fn(async (script: string) => {
        calls.push(script.includes("pexpire") ? "renew" : "release");
        return 1;
      }),
    };
    await withLock(
      "t",
      10_000,
      () => new Promise((r) => setTimeout(r, 130)),
      redis as unknown as Parameters<typeof withLock>[3],
      90,
    );
    expect(redis.set.mock.calls[0]![3]).toBe(90); // not the 10 s maximum
    expect(calls.filter((c) => c === "renew").length).toBeGreaterThanOrEqual(2);
    expect(calls.at(-1)).toBe("release");
  });

  it("daily jobs are watched too", () => {
    expect(dailyTasks()).toEqual(["retention", "archive", "recon-daily"]);
    const now = Date.parse("2026-11-30T10:00:00Z");
    const runs: Record<string, string> = { _scheduledAt: String(now - 40 * 3_600_000) };
    for (const s of taskSchedules()) runs[s.task] = String(now - 10_000);
    expect(staleTasks(runs, now)).toEqual([{ task: "recon-daily", ageS: null }]);
    runs["recon-daily"] = String(now - 20 * 3_600_000);
    expect(staleTasks(runs, now)).toEqual([]);
  });
});

// ─── #197 — uptime alerts ─────────────────────────────────────────────────────

describe("uptime alert outbox (#197)", () => {
  const alert = (action: "trigger" | "resolve", at: number) => ({
    action,
    severity: "critical" as const,
    target: "app",
    kind: "down" as const,
    dedupKey: "k",
    summary: action,
    at,
  });

  it("keeps an undelivered alert, in order, until the channel accepts it", async () => {
    const state = emptyState();
    const now = Date.now();
    let up = false;
    const sent: string[] = [];
    const send = async (channel: string, a: { action: string }) => {
      if (channel === "pagerduty" && !up) throw new Error("ECONNREFUSED");
      sent.push(`${channel}:${a.action}`);
    };
    queueAlerts(state, [alert("trigger", now)], ["pagerduty", "email"]);
    const r1 = await drainAlerts(state, send, now);
    expect(r1.failed).toHaveLength(1);
    queueAlerts(state, [alert("resolve", now)], ["pagerduty", "email"]);
    await drainAlerts(state, send, now); // still failing: resolve must not overtake trigger
    expect(sent).toEqual(["email:trigger", "email:resolve"]);
    expect(JSON.parse(JSON.stringify(state)).outbox).toHaveLength(2); // survives a restart
    up = true;
    await drainAlerts(state, send, now);
    expect(sent.slice(2)).toEqual(["pagerduty:trigger", "pagerduty:resolve"]);
    expect(state.outbox).toEqual([]);
  });

  it("drops alerts older than 24 h", async () => {
    const state = emptyState();
    queueAlerts(state, [alert("trigger", 0)], ["email"]);
    const r = await drainAlerts(state, async () => {}, Date.now());
    expect(r).toMatchObject({ sent: 0, dropped: 1 });
  });
});

// ─── #188 / #190 / #194 / #195 ────────────────────────────────────────────────

describe("connector health per partner config (#190)", () => {
  const o = (id: number, status: "Healthy" | "Degraded" | "Unhealthy") => ({
    status,
    latencyMs: id,
    message: `m${id}`,
    partnerConfigId: id,
  });
  it("is Unhealthy only when every config is", () => {
    expect(summarizeHealth([o(1, "Unhealthy")]).status).toBe("Unhealthy");
    expect(summarizeHealth([o(1, "Unhealthy"), o(2, "Unhealthy")]).status).toBe("Unhealthy");
    const mixed = summarizeHealth([o(1, "Healthy"), o(2, "Unhealthy")]);
    expect(mixed).toMatchObject({ status: "Degraded", partnerConfigId: 2 });
    expect(mixed.message).toContain("1/2 cấu hình lỗi — #2: m2");
    expect(summarizeHealth([o(1, "Healthy"), o(2, "Healthy")]).status).toBe("Healthy");
  });
});

describe("plugin manifest (#194)", () => {
  const demo = () =>
    JSON.parse(
      readFileSync(path.resolve("examples/connector-plugins/demopay/plugin/manifest.json"), "utf8"),
    );
  it("a 204 callback answer has no body and does not throw", () => {
    const m = demo();
    m.callback.responses.ok = { status: 204, body: "" };
    const manifest = parseManifest(JSON.stringify(m));
    const res = respond({ manifest }, "ok");
    expect(res.status).toBe(204);
    expect(res.body).toBeNull();
  });
  it("merchantCode cannot be declared secret (it is stored and shown in clear)", () => {
    const m = demo();
    m.config.merchantCode.secret = true;
    expect(() => parseManifest(JSON.stringify(m))).toThrow(/merchantCode/);
  });
});

describe("audit (#188, #195)", () => {
  it("records a failure when the handler throws, then rethrows", async () => {
    db.auditLog.create.mockResolvedValue({});
    const req = new Request("http://localhost/api/internal/x", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: "{}",
    });
    await expect(
      withAudit(req, { action: "connector.status", entityType: "connector" }, async () => {
        throw new Error("reload failed");
      }),
    ).rejects.toThrow("reload failed");
    expect(db.auditLog.create).toHaveBeenCalledTimes(1);
    expect(db.auditLog.create.mock.calls[0]![0].data).toMatchObject({
      action: "connector.status",
      result: "failure",
    });
  });

  it("filter options are grouped by the database", async () => {
    db.auditLog.groupBy
      .mockResolvedValueOnce([{ action: "a" }])
      .mockResolvedValueOnce([{ entityType: "e" }]);
    db.transactionLog.groupBy.mockResolvedValue([{ event: "created" }]);
    expect(await auditOptions()).toEqual({
      actions: ["a"],
      entityTypes: ["e"],
      events: ["created"],
    });
  });
});

// ─── #186 / #187 / #198 — backup scripts ──────────────────────────────────────

describe("backup scripts", () => {
  const lib = path.resolve("scripts/backup-lib.sh");
  const tmp = mkdtempSync(path.join(os.tmpdir(), "qa6-"));
  const key = path.join(tmp, "key");
  writeFileSync(key, "right\n");
  writeFileSync(path.join(tmp, "wrong"), "wrong\n");

  function makeSet(name: string, sql: string): string {
    const dir = path.join(tmp, name);
    mkdirSync(dir);
    writeFileSync(path.join(dir, "db.sql"), sql);
    execFileSync("bash", [
      "-c",
      `gzip -c "$1/db.sql" | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass "file:$2" > "$1/db.sql.gz.enc"`,
      "_",
      dir,
      key,
    ]);
    return dir;
  }
  const preflight = (dir: string, keyFile?: string) =>
    spawnSync("bash", ["-c", `source "$1"; preflight_set "$2" false`, "_", lib, dir], {
      encoding: "utf8",
      env: {
        NODE_ENV: "test",
        PATH: process.env.PATH,
        ...(keyFile ? { BACKUP_ENCRYPTION_KEY_FILE: keyFile } : {}),
      },
    });

  it("#186: restore reads the whole set before anything is dropped", () => {
    const good = makeSet("good", "SELECT 1;\n-- Dump completed on 2026-11-30\n");
    expect(preflight(good, key).status).toBe(0);
    expect(preflight(good).stderr).toMatch(/is encrypted/);
    expect(preflight(good, path.join(tmp, "wrong")).stderr).toMatch(/cannot read/);
    expect(preflight(makeSet("cut", "SELECT 1;\n"), key).stderr).toMatch(/incomplete/);
    const restore = readFileSync("scripts/restore.sh", "utf8");
    expect(restore.indexOf("preflight_set")).toBeLessThan(restore.indexOf("DROP DATABASE"));
    expect(restore.indexOf("preflight_set")).toBeGreaterThan(0);
  });

  it("#187: ~/.my.cnf cannot replace the host of DATABASE_URL", () => {
    for (const f of ["backup-lib.sh", "backup.sh", "restore.sh", "backup-verify.sh"]) {
      expect(readFileSync(`scripts/${f}`, "utf8")).not.toMatch(/--defaults-extra-file/);
    }
  });

  it("a + in the password of DATABASE_URL stays a +", () => {
    const r = spawnSync(
      "bash",
      ["-c", `source "$1"; parse_db_url; printf '%s' "$DB_PASS"`, "_", lib],
      {
        encoding: "utf8",
        env: {
          NODE_ENV: "test",
          PATH: process.env.PATH,
          DATABASE_URL: "mysql://u:a+b%40c@h:3306/db",
        },
      },
    );
    expect(r.stdout).toBe("a+b@c");
  });

  it("#198: compose does not override backup / alert settings of .env.local with empty values", () => {
    const compose = readFileSync("docker-compose.yml", "utf8");
    for (const v of [
      "BACKUP_ENCRYPTION_KEY_FILE",
      "BACKUP_UPLOAD_CMD",
      "HEALTH_TOKEN",
      "PAGERDUTY_ROUTING_KEY",
      "MONITOR_ALERT_EMAILS",
    ]) {
      expect(compose).not.toContain(`${v}: \${`);
    }
  });
});
