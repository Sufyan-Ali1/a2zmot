import { randomBytes } from "node:crypto";
import { chmod, readFile, writeFile } from "node:fs/promises";
import { parseEnv } from "node:util";

const dockerEnvPath = ".env.docker";
let dockerEnv;
try {
  dockerEnv = parseEnv(await readFile(dockerEnvPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  dockerEnv = { POSTGRES_PASSWORD: randomBytes(32).toString("base64url"), POSTGRES_PORT: "55433" };
  await writeFile(dockerEnvPath, `# Local Docker PostgreSQL credentials; do not commit.\nPOSTGRES_PASSWORD=${dockerEnv.POSTGRES_PASSWORD}\nPOSTGRES_PORT=${dockerEnv.POSTGRES_PORT}\n`, { mode: 0o600, flag: "wx" });
}
const password = dockerEnv.POSTGRES_PASSWORD;
const port = dockerEnv.POSTGRES_PORT || "55433";
if (!password || password.length < 32 || !/^\d{4,5}$/.test(port) || Number(port) > 65535 || Number(port) < 1024) {
  throw new Error("Check POSTGRES_PASSWORD (at least 32 characters) and POSTGRES_PORT in .env.docker.");
}
await chmod(dockerEnvPath, 0o600);

const localEnvPath = ".env.local";
let existing = "";
try { existing = await readFile(localEnvPath, "utf8"); }
catch (error) { if (error.code !== "ENOENT") throw error; }
const connection = `DATABASE_URL=postgresql://a2zmot:${encodeURIComponent(password)}@127.0.0.1:${port}/a2zmot`;
const databaseLine = /^\s*(?:export\s+)?DATABASE_URL\s*=.*$/m;
let updated = databaseLine.test(existing) ? existing.replace(databaseLine, connection) : `${existing}${existing && !existing.endsWith("\n") ? "\n" : ""}${connection}\n`;
if (!/^\s*(?:export\s+)?FORMS_APP_ORIGIN\s*=/m.test(updated)) updated += "FORMS_APP_ORIGIN=http://localhost:3000\n";
await writeFile(localEnvPath, updated, { mode: 0o600 });
await chmod(localEnvPath, 0o600);
console.log(`Local database configuration saved.\nHost: 127.0.0.1:${port}\nDatabase: a2zmot\nUser: a2zmot\nCredentials are stored privately in .env.docker and .env.local.\nExisting non-database settings were preserved.`);
