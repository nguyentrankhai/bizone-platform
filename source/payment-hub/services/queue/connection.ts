import type { ConnectionOptions, JobsOptions, Queue } from "bullmq";
import { createRedis, isClusterMode, queuePrefix, redisUrl } from "@/lib/redis";

/**
 * BullMQ connection + key prefix (P7.4). Single server → connection options (BullMQ opens its
 * own connections); cluster → an ioredis `Cluster` instance (BullMQ duplicates it for blocking
 * commands) and the hash-tagged prefix `{payhub}` so each queue stays in one slot.
 * Workers require maxRetriesPerRequest: null so blocking commands are never aborted.
 */
export function queueConnection(): ConnectionOptions {
  if (isClusterMode()) return createRedis() as ConnectionOptions;
  return { url: redisUrl(), maxRetriesPerRequest: null };
}

/** `{ connection, prefix }` for every `new Worker` of Payment Hub. */
export function queueOptions(): { connection: ConnectionOptions; prefix: string } {
  return { connection: queueConnection(), prefix: queuePrefix() };
}

/**
 * `{ connection, prefix }` for every `new Queue` (producers, QA-6 #184). A worker waits for Redis
 * forever; a producer must not: with the worker options `add()` hung while Redis was down, so the
 * webhook outbox kept its claim and a restart in that window lost the webhook. Commands now fail
 * at once while the connection is down. (On a cluster BullMQ needs the offline queue — `addJob`'s
 * timeout covers it.)
 */
export function producerOptions(): { connection: ConnectionOptions; prefix: string } {
  const connection = isClusterMode()
    ? queueConnection()
    : { url: redisUrl(), maxRetriesPerRequest: 1, enableOfflineQueue: false };
  return { connection, prefix: queuePrefix() };
}

const ADD_TIMEOUT_MS = Number(process.env.QUEUE_ADD_TIMEOUT_MS) || 3000;

/** The job was not accepted by Redis in time (it may still be, later: use a `jobId`). */
export class QueueUnavailableError extends Error {
  constructor(queue: string, why: string) {
    super(`Queue ${queue} unavailable: ${why}`);
    this.name = "QueueUnavailableError";
  }
}

/** Run a queue command, failing after QUEUE_ADD_TIMEOUT_MS instead of waiting for Redis. */
export async function withQueueTimeout<T>(
  name: string,
  op: () => Promise<T>,
  timeoutMs = ADD_TIMEOUT_MS,
): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const run = op();
  run.catch(() => {}); // a late failure after the timeout must not be unhandled
  try {
    return await Promise.race([
      run,
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new QueueUnavailableError(name, `no answer in ${timeoutMs} ms`)),
          timeoutMs,
        );
      }),
    ]);
  } catch (e) {
    if (e instanceof QueueUnavailableError) throw e;
    throw new QueueUnavailableError(name, e instanceof Error ? e.message : String(e));
  } finally {
    clearTimeout(timer);
  }
}

/** `queue.add` that fails instead of hanging while Redis is down. Always pass a `jobId`. */
export async function addJob<T>(
  queue: Queue<T>,
  name: string,
  data: NoInfer<T>,
  opts: JobsOptions & { jobId: string },
): Promise<void> {
  // Queue<T>.add is typed on extracted data / name generics — the plain signature is enough here
  const add = queue.add.bind(queue) as unknown as (
    n: string,
    d: T,
    o: JobsOptions,
  ) => Promise<unknown>;
  await withQueueTimeout(queue.name, () => add(name, data, opts));
}
