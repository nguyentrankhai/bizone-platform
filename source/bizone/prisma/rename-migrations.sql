-- Zero-pad the migration names recorded before 2026-11-30 (`2_x` → `0002_x`).
-- Prisma applies migration folders in lexical order, so `10_…` ran before `2_…` and a fresh install
-- failed. The folders are now `0000_…`; databases deployed earlier still record the old names and
-- `migrate deploy` would try to apply everything again.
--
-- Runs before `prisma migrate deploy` (`npm run db:migrate`). Safe to repeat, does nothing on an
-- empty database or once the names are padded. Same file in source/bizone and source/payment-hub.
BEGIN NOT ATOMIC
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = DATABASE() AND table_name = '_prisma_migrations'
  ) THEN
    -- `prisma migrate deploy` was run before this step. It stops without changing anything: BizOne
    -- at `0000_init` (table exists), Payment Hub at `0001_…` (column exists; its `0000_init` is all
    -- CREATE TABLE IF NOT EXISTS). Close those attempts, like `prisma migrate resolve --rolled-back`.
    UPDATE `_prisma_migrations` p
      JOIN `_prisma_migrations` o
        ON p.migration_name = CONCAT(LPAD(SUBSTRING_INDEX(o.migration_name, '_', 1), 4, '0'),
                                     SUBSTRING(o.migration_name, LOCATE('_', o.migration_name)))
       AND o.finished_at IS NOT NULL AND o.rolled_back_at IS NULL
      SET p.rolled_back_at = CURRENT_TIMESTAMP(3)
      WHERE o.migration_name REGEXP '^[01]_' AND p.rolled_back_at IS NULL;

    -- Any other migration recorded under both names: never merge the two histories silently.
    IF EXISTS (
      SELECT 1 FROM `_prisma_migrations` o
        JOIN `_prisma_migrations` p
          ON p.migration_name = CONCAT(LPAD(SUBSTRING_INDEX(o.migration_name, '_', 1), 4, '0'),
                                       SUBSTRING(o.migration_name, LOCATE('_', o.migration_name)))
      WHERE o.migration_name REGEXP '^[0-9]{1,3}_'
        AND o.rolled_back_at IS NULL AND p.rolled_back_at IS NULL
    ) THEN
      SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT =
        '_prisma_migrations holds both the old and the zero-padded name of a migration - fix by hand';
    END IF;

    UPDATE `_prisma_migrations`
      SET migration_name = CONCAT(LPAD(SUBSTRING_INDEX(migration_name, '_', 1), 4, '0'),
                                  SUBSTRING(migration_name, LOCATE('_', migration_name)))
      WHERE migration_name REGEXP '^[0-9]{1,3}_';
  END IF;
END;
