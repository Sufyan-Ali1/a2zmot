import nextEnv from "@next/env";
import { readFile } from "node:fs/promises";
import pg from "pg";

nextEnv.loadEnvConfig(process.cwd());
if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL in .env.local or your deployment environment first.");
  process.exit(1);
}
const client = new pg.Client({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 5000 });
try {
  await client.connect();
  for (const file of ["001-enquiries.sql", "002-enquiry-captchas.sql", "003-admin-users.sql"]) {
    await client.query(await readFile(new URL(`../db/${file}`, import.meta.url), "utf8"));
  }
  console.log("Enquiry database migration completed.");
} catch (error) {
  const code = typeof error.code === "string" && /^[A-Z0-9_]+$/.test(error.code) ? ` (${error.code})` : "";
  console.error(`Migration failed${code}. Check database connectivity and schema permissions. Credentials were not logged.`);
  process.exitCode = 1;
} finally { await client.end(); }
