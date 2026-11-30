import "dotenv/config";
import { Client } from "pg";
import { spawnSync } from "node:child_process";
import { decrypt } from "../src/server/security";
import { db } from "../src/server/db";
const file = process.argv[2];
if (!file)
  throw new Error("Usage: npx tsx scripts/restore-check.ts backups/file.dump");
const url = new URL(process.env.DATABASE_URL!);
url.pathname = "/postgres";
const admin = new Client({ connectionString: url.toString() });
await admin.connect();
const name = `hoangyen_restore_${Date.now()}`;
await admin.query(`CREATE DATABASE "${name}"`);
await admin.end();
url.pathname = `/${name}`;
const result = spawnSync(
  "pg_restore",
  ["--exit-on-error", "--no-owner", "--dbname", name, file],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      PGHOST: url.hostname,
      PGPORT: url.port || "5432",
      PGUSER: decodeURIComponent(url.username),
      PGPASSWORD: decodeURIComponent(url.password),
    },
  },
);
if (result.status !== 0) process.exit(result.status ?? 1);
const restored = new Client({ connectionString: url.toString() });
await restored.connect();
const counts = await restored.query(
  'SELECT (SELECT COUNT(*) FROM "Room") AS rooms, (SELECT COUNT(*) FROM "Customer") AS customers, (SELECT COUNT(*) FROM "Invoice") AS invoices, (SELECT COUNT(*) FROM "Payment") AS payments',
);
const customer = await restored.query(
  'SELECT "identityEncrypted" FROM "Customer" LIMIT 1',
);
if (customer.rowCount) decrypt(customer.rows[0].identityEncrypted);
console.log(
  `Restore verified into ${name}. Counts ${JSON.stringify(counts.rows[0])}. PII decryption ${customer.rowCount ? "verified" : "no customer records"}.`,
);
await restored.end();
await db.$disconnect();
