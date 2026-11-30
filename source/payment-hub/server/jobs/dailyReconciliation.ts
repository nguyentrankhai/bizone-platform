import type { Job } from "bullmq";
import {
  createRun,
  dailyCandidates,
  executeRun,
  vnYesterday,
} from "@/server/services/reconciliation.service";
import { getReconQueue, type ReconJob } from "@/services/reconciliation/queue";
import { withQueueTimeout } from "@/services/queue/connection";
import { RECON_DAILY_CRON, RECON_DAILY_TASK, markTaskRun } from "@/services/queue/maintenance";

/**
 * Daily reconciliation (P5.4, SRS-PH-RECON-01-01): at 00:00 Vietnam time reconcile yesterday for
 * every partner config with activity that day and a status-query API (VNPay, MoMo, ZaloPay).
 * VietQR has no such API: it is reconciled by importing the bank statement (admin UI).
 */

export async function runDailyReconciliation(day = vnYesterday()): Promise<number> {
  const ids = await dailyCandidates(day);
  for (const partnerConfigId of ids) {
    try {
      const run = await createRun({
        partnerConfigId,
        runDate: day,
        source: "Api",
        triggeredBy: "system:recon-daily",
      });
      const done = await executeRun(run.id);
      console.log(
        `[recon] ${day} partner config #${partnerConfigId}: ${done.status} — matched ${done.matched_count}, PH-only ${done.unmatched_paymenthub}, partner-only ${done.unmatched_partner}, amount ${done.amount_mismatch_count}, unverified ${done.unverified_count}`,
      );
    } catch (e) {
      console.error(
        `[recon] ${day} partner config #${partnerConfigId}:`,
        e instanceof Error ? e.message : e,
      );
    }
  }
  return ids.length;
}

export async function processReconciliationJob(job: Job<ReconJob>): Promise<unknown> {
  if (job.data.kind === "run") {
    const run = await executeRun(job.data.runId);
    return { status: run.status };
  }
  const partners = await runDailyReconciliation(job.data.day);
  await markTaskRun(RECON_DAILY_TASK);
  return { partners };
}

export async function scheduleDailyReconciliation(): Promise<void> {
  await getReconQueue().upsertJobScheduler(
    RECON_DAILY_TASK,
    { pattern: RECON_DAILY_CRON, tz: "Asia/Ho_Chi_Minh" },
    { name: "daily", data: { kind: "daily" }, opts: { attempts: 1 } },
  );
}

/** Put the daily schedule back when Redis lost it (QA-6 #196). Returns true when it was missing. */
export async function ensureDailyReconciliation(): Promise<boolean> {
  const queue = getReconQueue();
  const known = await withQueueTimeout(queue.name, () => queue.getJobScheduler(RECON_DAILY_TASK));
  if (known) return false;
  await withQueueTimeout(queue.name, () => scheduleDailyReconciliation());
  return true;
}
