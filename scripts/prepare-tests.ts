import "dotenv/config";
import { Client } from "pg";
import { spawnSync } from "node:child_process";
const url = new URL(process.env.DATABASE_URL!);
url.pathname = "/postgres";
const client = new Client({ connectionString: url.toString() });
await client.connect();
if (
  !(
    await client.query(
      "SELECT 1 FROM pg_database WHERE datname='hoangyen_test'",
    )
  ).rowCount
)
  await client.query("CREATE DATABASE hoangyen_test");
await client.end();
url.pathname = "/hoangyen_test";
for (const args of [
  ["prisma", "migrate", "deploy"],
  ["tsx", "prisma/seed.ts"],
]) {
  const result = spawnSync("npx", args, {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: url.toString() },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
