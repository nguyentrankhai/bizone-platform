import { fork, type ChildProcess } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, realpathSync, renameSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";
import type { ConnectorConfig } from "./types";
import { SANDBOX_HOST_SOURCE } from "./sandbox-host-source";

/**
 * Connector sandbox (P7.1, SRS §3.3.6 / SRS-PH-PARTNER-02-08) — every plugin runs in its own Node
 * child process started from services/connectors/sandbox-host.mjs:
 *   - process isolation: a crash, a hang or a memory blow-up only kills that process; the core and
 *     other connectors keep running (the next call starts a fresh process)
 *   - permission model: no file writes, no child processes / workers / addons, reads only the
 *     plugin directory; only harmless built-ins importable; fetch limited to allowed hosts
 *   - resource isolation: heap limit (CONNECTOR_SANDBOX_MAX_HEAP_MB), ≤ MAX_INFLIGHT concurrent
 *     calls, per-call timeout — the process of a call that timed out takes no new calls (it may be
 *     stuck in a loop) and is killed once its other calls ended (QA-6 #193: a slow health check
 *     used to kill refunds in flight); crash loops trip a short breaker (calls fail fast)
 *   - state isolation: the environment of the child only has NODE_ENV / TZ — Hub secrets
 *     (DATABASE_URL, PARTNER_ENCRYPTION_KEY…) never reach plugin code; the partner config of a call
 *     is passed with that call only
 * Plugin log lines are prefixed with the connector code and have the secrets of recent calls
 * masked (Security Contract: no sensitive logging).
 */

const MAX_HEAP_MB = Number(process.env.CONNECTOR_SANDBOX_MAX_HEAP_MB ?? 128);
const MAX_INFLIGHT = 50;
const START_TIMEOUT_MS = 10_000;
const CRASH_WINDOW_MS = 60_000;
const CRASH_LIMIT = 5;
const CRASH_COOLDOWN_MS = 30_000;
const LOG_LINE_MAX = 1000;

/** Directory where processes extract plugin packages (and write the sandbox host). */
export function pluginBaseDir(): string {
  const base = process.env.CONNECTOR_PLUGIN_DIR || path.join(os.tmpdir(), "payhub-connectors");
  mkdirSync(base, { recursive: true, mode: 0o700 });
  return base;
}

let hostPath: string | null = null;

/**
 * The host script on disk: services/connectors/sandbox-host.mjs, embedded at build time
 * (sandbox-host-source.ts) and written once under the plugin directory — independent of the
 * working directory and of how the process was bundled. Named by content hash, written atomically.
 */
export function sandboxHostPath(): string {
  if (process.env.CONNECTOR_SANDBOX_HOST) return process.env.CONNECTOR_SANDBOX_HOST;
  if (hostPath && existsSync(hostPath)) return hostPath;
  const hash = createHash("sha256").update(SANDBOX_HOST_SOURCE).digest("hex").slice(0, 12);
  const file = path.join(pluginBaseDir(), `sandbox-host-${hash}.mjs`);
  if (!existsSync(file)) {
    const tmp = `${file}.${process.pid}.tmp`;
    writeFileSync(tmp, SANDBOX_HOST_SOURCE, { mode: 0o600 });
    renameSync(tmp, file);
  }
  hostPath = file;
  return file;
}

export class SandboxError extends Error {
  constructor(
    message: string,
    /** Error code thrown by the plugin (VALIDATION_ERROR… — business errors stop the fallback) */
    public readonly code?: string,
    public readonly kind: "plugin" | "timeout" | "crashed" | "unavailable" | "busy" = "plugin",
  ) {
    super(message);
    this.name = "SandboxError";
  }
}

export interface SandboxSpec {
  code: string;
  /** extracted package directory */
  dir: string;
  entry: string;
  allowedHosts: string[];
}

interface Pending {
  child: ChildProcess;
  resolve(value: unknown): void;
  reject(e: Error): void;
  timer: NodeJS.Timeout;
}

/** A retired sandbox (upgrade / removal) stops after this long without calls. */
const RETIRE_IDLE_MS = 5000;
/** Processes left to finish their calls after a timeout; the oldest is killed beyond that. */
const MAX_DRAINING = 3;

type Op = "probe" | "invoke" | "callbackKeys";

export interface CallOptions {
  config?: ConnectorConfig;
  method?: string;
  args?: unknown[];
  timeoutMs?: number;
}

export class PluginSandbox {
  private child: ChildProcess | null = null;
  private ready: Promise<void> | null = null;
  private seq = 0;
  private pending = new Map<number, Pending>();
  private crashes: number[] = [];
  private cooldownUntil = 0;
  private disposed = false;
  private starting = 0;
  private lastCallAt = 0;
  /** Processes that had a timed-out call: no new calls, killed when their last call ends */
  private draining: ChildProcess[] = [];
  private secrets = new Set<string>();

  constructor(readonly spec: SandboxSpec) {}

  get inflight(): number {
    return this.pending.size;
  }

  get running(): boolean {
    return !!this.child && this.child.exitCode === null && !this.child.killed;
  }

  async call<T>(op: Op, opts: CallOptions = {}): Promise<T> {
    if (this.disposed) {
      throw new SandboxError(`Connector ${this.spec.code} đã được gỡ`, undefined, "unavailable");
    }
    if (Date.now() < this.cooldownUntil) {
      throw new SandboxError(
        `Connector ${this.spec.code} tạm ngắt sau nhiều lần sập tiến trình`,
        undefined,
        "unavailable",
      );
    }
    if (this.pending.size >= MAX_INFLIGHT) {
      throw new SandboxError(`Connector ${this.spec.code} đang quá tải`, undefined, "busy");
    }
    if (opts.config) this.remember(opts.config);
    this.lastCallAt = Date.now();
    this.starting++;
    let child: ChildProcess;
    try {
      child = await this.start();
    } catch (e) {
      // the call never reached the plugin: callers may treat it as "nothing was sent"
      throw new SandboxError(e instanceof Error ? e.message : String(e), undefined, "unavailable");
    } finally {
      this.starting--;
    }
    const id = ++this.seq;
    const timeoutMs = Math.max(1000, opts.timeoutMs ?? 30_000);
    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.settle(
          id,
          new SandboxError(
            `Connector ${this.spec.code} không phản hồi sau ${timeoutMs} ms`,
            undefined,
            "timeout",
          ),
        );
        this.drain(child);
      }, timeoutMs);
      this.pending.set(id, { child, resolve: resolve as (v: unknown) => void, reject, timer });
      child.send(
        { type: "call", id, op, config: opts.config, method: opts.method, args: opts.args ?? [] },
        (err) => {
          if (err) this.settle(id, new SandboxError(`IPC: ${err.message}`, undefined, "crashed"));
        },
      );
    });
  }

  /**
   * Retire the sandbox: connectors built before the switch may still use it, so it keeps serving
   * until it has been idle for a few seconds (≤ graceMs), then refuses calls and stops.
   */
  dispose(graceMs = 30_000): void {
    const until = Date.now() + graceMs;
    const idleMs = Math.min(RETIRE_IDLE_MS, graceMs);
    const finish = () => {
      this.disposed = true;
      const gone = new SandboxError(`Connector ${this.spec.code} đã được gỡ`);
      for (const child of [this.child, ...this.draining]) {
        if (child) this.kill(child, gone);
      }
    };
    const idle = () =>
      this.pending.size === 0 && this.starting === 0 && Date.now() - this.lastCallAt >= idleMs;
    if (idle()) return finish();
    const tick = setInterval(() => {
      if (!idle() && Date.now() < until) return;
      clearInterval(tick);
      finish();
    }, 200);
    tick.unref();
  }

  /** No new calls for this process; kill it when its last call ended. */
  private drain(child: ChildProcess): void {
    if (this.child === child) {
      this.child = null;
      this.ready = null;
    }
    if (!this.draining.includes(child)) this.draining.push(child);
    this.reap();
    while (this.draining.length > MAX_DRAINING) {
      this.kill(
        this.draining[0]!,
        new SandboxError(`Tiến trình connector ${this.spec.code} bị dừng`, undefined, "crashed"),
      );
    }
  }

  private reap(): void {
    for (const child of [...this.draining]) {
      if (![...this.pending.values()].some((p) => p.child === child)) this.kill(child);
    }
  }

  private kill(child: ChildProcess, err?: Error): void {
    this.draining = this.draining.filter((c) => c !== child);
    this.fail(err ?? new SandboxError("stopped", undefined, "crashed"), child);
  }

  private remember(config: ConnectorConfig): void {
    for (const s of [config.apiKey, config.secretKey]) {
      if (s && s.length >= 4) this.secrets.add(s);
    }
    if (this.secrets.size > 50) {
      this.secrets = new Set([...this.secrets].slice(-50));
    }
  }

  private redact(line: string): string {
    let out = line.length > LOG_LINE_MAX ? `${line.slice(0, LOG_LINE_MAX)}…` : line;
    for (const s of this.secrets) out = out.split(s).join("••••");
    return out;
  }

  private start(): Promise<ChildProcess> {
    if (this.ready && this.running) {
      const current = this.child!;
      return this.ready.then(() => current);
    }
    // The permission model compares real paths (macOS: /var → /private/var).
    const host = realpathSync(/*turbopackIgnore: true*/ sandboxHostPath());
    const dir = realpathSync(/*turbopackIgnore: true*/ this.spec.dir);
    const child = fork(host, [], {
      execPath: process.execPath,
      execArgv: [
        "--permission",
        `--allow-fs-read=${host}`,
        `--allow-fs-read=${dir}`,
        `--max-old-space-size=${MAX_HEAP_MB}`,
        "--disallow-code-generation-from-strings",
      ],
      env: { NODE_ENV: process.env.NODE_ENV ?? "production", TZ: process.env.TZ ?? "UTC" },
      cwd: dir,
      serialization: "advanced",
      stdio: ["ignore", "pipe", "pipe", "ipc"],
    });
    this.child = child;
    for (const [stream, log] of [
      [child.stdout, console.log],
      [child.stderr, console.error],
    ] as const) {
      if (!stream) continue;
      createInterface({ input: stream }).on("line", (line) =>
        log(`[connector:${this.spec.code}] ${this.redact(line)}`),
      );
    }

    this.ready = new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new SandboxError(`Connector ${this.spec.code} không khởi động được`));
        this.fail(new SandboxError("start timeout", undefined, "crashed"), child);
      }, START_TIMEOUT_MS);
      child.on("message", (raw: unknown) => {
        const msg = raw as {
          type?: string;
          id?: number;
          ok?: boolean;
          value?: unknown;
          error?: { message?: string; code?: string };
        };
        if (msg?.type === "ready") {
          clearTimeout(timer);
          resolve();
        } else if (msg?.type === "fatal") {
          clearTimeout(timer);
          const e = new SandboxError(
            `Plugin ${this.spec.code} lỗi: ${msg.error?.message ?? "?"}`,
            undefined,
            "crashed",
          );
          reject(e);
          this.fail(e, child);
        } else if (msg?.type === "result" && typeof msg.id === "number") {
          if (msg.ok) this.settle(msg.id, null, msg.value);
          else
            this.settle(
              msg.id,
              new SandboxError(msg.error?.message ?? "Plugin error", msg.error?.code, "plugin"),
            );
        }
      });
      child.on("exit", (code, signal) => {
        clearTimeout(timer);
        reject(new SandboxError(`Plugin ${this.spec.code} thoát (${signal ?? code})`));
        if (this.child === child) {
          this.child = null;
          this.ready = null;
        }
        // Crashes and kills after a timeout both count towards the crash-loop breaker.
        if (!this.disposed) this.noteCrash(code, signal);
        this.draining = this.draining.filter((c) => c !== child);
        this.rejectAll(
          new SandboxError(
            `Tiến trình connector ${this.spec.code} dừng (${signal ?? code})`,
            undefined,
            "crashed",
          ),
          child,
        );
      });
      child.on("error", (err) => {
        console.error(`[connector:${this.spec.code}] process error: ${err.message}`);
      });
      child.send({
        type: "init",
        dir,
        entry: this.spec.entry,
        allowedHosts: this.spec.allowedHosts,
      });
    });
    // Avoid an unhandled rejection when nobody awaits a failed start.
    this.ready.catch(() => {});
    return this.ready.then(() => child);
  }

  private noteCrash(code: number | null, signal: NodeJS.Signals | null): void {
    const now = Date.now();
    this.crashes = [...this.crashes.filter((t) => now - t < CRASH_WINDOW_MS), now];
    console.error(
      `[connector:${this.spec.code}] sandbox process exited (${signal ?? code}) — ${this.crashes.length} in ${CRASH_WINDOW_MS / 1000}s`,
    );
    if (this.crashes.length >= CRASH_LIMIT) {
      this.cooldownUntil = now + CRASH_COOLDOWN_MS;
      this.crashes = [];
      console.error(
        `[connector:${this.spec.code}] too many crashes — calls refused for ${CRASH_COOLDOWN_MS / 1000}s`,
      );
    }
  }

  private settle(id: number, err: Error | null, value?: unknown): void {
    const p = this.pending.get(id);
    if (!p) return;
    this.pending.delete(id);
    clearTimeout(p.timer);
    if (err) p.reject(err);
    else p.resolve(value);
    if (this.draining.length) this.reap();
  }

  /** Fail the pending calls of one process (another process may be serving others). */
  private rejectAll(err: Error, child: ChildProcess): void {
    for (const [id, p] of [...this.pending]) if (p.child === child) this.settle(id, err);
  }

  /** Kill a process and fail its pending calls. */
  private fail(err: Error, child: ChildProcess): void {
    if (child.exitCode === null) child.kill("SIGKILL");
    if (child === this.child) {
      this.child = null;
      this.ready = null;
    }
    this.rejectAll(err, child);
  }
}
