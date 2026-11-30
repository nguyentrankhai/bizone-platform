-- QA-6 fix.
-- #183: the refund row keeps the Idempotency-Key of its request (SHA-256) and the fingerprint of the
-- body, so losing the Redis claim never lets a retry refund a second time.
ALTER TABLE `refunds`
  ADD COLUMN `idempotency_hash` CHAR(64) NULL AFTER `channel`,
  ADD COLUMN `idempotency_fp` CHAR(64) NULL AFTER `idempotency_hash`,
  ADD INDEX `idx_refund_idempotency` (`transaction_id`, `idempotency_hash`);

-- #184: notify_webhook = 1 now means "not confirmed delivered": webhook_sent_at NULL = not enqueued,
-- set = enqueued; the recovery task resets notify_webhook to 0 once every endpoint has a final
-- result. Index for the outbox sweep and the recovery (transactions had none).
ALTER TABLE `transactions`
  ADD INDEX `idx_txn_outbox` (`notify_webhook`, `webhook_sent_at`);

-- Rows enqueued before this migration are taken as delivered, except the last 2 days, which the
-- recovery task checks (it finds webhooks lost by a Redis outage). SQL keeps updated_at as is.
UPDATE `transactions` SET `notify_webhook` = 0
  WHERE `notify_webhook` = 1 AND `webhook_sent_at` < UTC_TIMESTAMP() - INTERVAL 2 DAY;
UPDATE `refunds` SET `notify_webhook` = 0
  WHERE `notify_webhook` = 1 AND `webhook_sent_at` < UTC_TIMESTAMP() - INTERVAL 2 DAY;
UPDATE `disputes` SET `notify_webhook` = 0
  WHERE `notify_webhook` = 1 AND `webhook_sent_at` < UTC_TIMESTAMP() - INTERVAL 2 DAY;
