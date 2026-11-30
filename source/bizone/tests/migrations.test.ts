import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = fileURLToPath(new URL("../", import.meta.url));
const dir = `${root}prisma/migrations`;
const names = readdirSync(dir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name);

// Prisma applies folders in lexical order: an unpadded `10_x` runs before `2_x` and a fresh install
// fails. `prisma migrate dev` creates timestamped folders — rename them to the next number.
describe("prisma migrations", () => {
  it("folders are zero-padded to 4 digits", () => {
    expect(names.length).toBeGreaterThan(0);
    expect(names.filter((n) => !/^\d{4}_[a-z0-9_]+$/.test(n))).toEqual([]);
  });

  it("numbers are unique and consecutive, so lexical order = numeric order", () => {
    const numbers = [...names].sort().map((n) => Number(n.slice(0, 4)));
    expect(numbers).toEqual(numbers.map((_, i) => i));
  });

  it("every folder has a migration.sql", () => {
    expect(names.filter((n) => !existsSync(`${dir}/${n}/migration.sql`))).toEqual([]);
  });

  it("db:migrate renames old names before migrate deploy", () => {
    const { scripts } = JSON.parse(readFileSync(`${root}package.json`, "utf8"));
    expect(scripts["db:migrate"]).toBe("npm run db:rename-migrations && prisma migrate deploy");
    expect(scripts["db:rename-migrations"]).toContain("prisma/rename-migrations.sql");
  });

  // Same file in source/bizone and source/payment-hub
  it("rename-migrations.sql matches the other app", () => {
    const sha = (f: string) => createHash("sha256").update(readFileSync(f)).digest("hex");
    const copy = ["bizone", "payment-hub"].map(
      (app) => `${root}../${app}/prisma/rename-migrations.sql`,
    );
    for (const f of copy.filter(existsSync))
      expect(sha(f)).toBe(sha(`${root}prisma/rename-migrations.sql`));
  });
});
