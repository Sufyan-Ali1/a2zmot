import nextEnv from "@next/env";
import { randomBytes, randomUUID, scrypt } from "node:crypto";
import { readFile, writeFile, chmod } from "node:fs/promises";
import { resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import pg from "pg";

nextEnv.loadEnvConfig(process.cwd());
const migrate = process.argv.includes("--migrate-existing");
const reset = process.argv.includes("--reset");
const username = process.argv.slice(2).find(value => !value.startsWith("--")) || (migrate ? process.env.ADMIN_USERNAME : "admin");
const path = resolve(".env.local");
let client;

async function choosePassword() {
  if (!process.stdin.isTTY) return randomBytes(24).toString("base64url");
  // Hide input rather than accepting passwords in command arguments/history.
  const output = new Writable({ write(_chunk, _encoding, callback) { callback(); } });
  const prompt = createInterface({ input: process.stdin, output, terminal: true });
  try {
    process.stdout.write("New password (12–256 characters; Enter to generate): ");
    const password = await prompt.question("");
    process.stdout.write("\n");
    if (!password) return randomBytes(24).toString("base64url");
    if (password.length < 12 || password.length > 256) throw new Error("PASSWORD_LENGTH");
    process.stdout.write("Confirm password: ");
    const confirmation = await prompt.question("");
    process.stdout.write("\n");
    if (password !== confirmation) throw new Error("PASSWORD_CONFIRMATION");
    return password;
  } finally { prompt.close(); }
}

try {
  if (!username || !/^[a-zA-Z0-9_.-]{3,64}$/.test(username)) throw new Error("USERNAME");
  if (!process.env.DATABASE_URL) throw new Error("DATABASE");
  let existing = "";
  try { existing = await readFile(path, "utf8"); } catch (error) { if (error.code !== "ENOENT") throw error; }
  client = new pg.Client({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 5000 });
  await client.connect();
  await client.query("BEGIN");
  const found = (await client.query("SELECT password_hash FROM users WHERE username = $1", [username])).rows[0];
  let password;
  let hash;
  if (migrate) {
    hash = process.env.ADMIN_PASSWORD_HASH;
    if (!hash || !/^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/.test(hash)) throw new Error("LEGACY");
    if (found && found.password_hash !== hash) throw new Error("EXISTS");
  } else {
    if (found && !reset) throw new Error("EXISTS");
    if (!found && reset) throw new Error("MISSING_USER");
    password = await choosePassword();
    const salt = randomBytes(16).toString("hex");
    const key = await new Promise((resolve, reject) => {
      scrypt(password, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }, (error, key) => error ? reject(error) : resolve(key));
    });
    hash = `scrypt$${salt}$${key.toString("hex")}`;
  }
  if (found && reset) {
    await client.query("UPDATE users SET password_hash = $1, updated_at = NOW() WHERE username = $2", [hash, username]);
  } else if (!found) {
    await client.query("INSERT INTO users (id, username, password_hash) VALUES ($1, $2, $3)", [randomUUID(), username, hash]);
  }
  let content = existing;
  if (migrate) content = content.replace(/^\s*(?:export\s+)?ADMIN_(?:USERNAME|PASSWORD_HASH)\s*=.*(?:\r?\n|$)/gm, "");
  if (!process.env.ADMIN_SESSION_SECRET) content += `${content.endsWith("\n") || !content ? "" : "\n"}ADMIN_SESSION_SECRET=${randomBytes(48).toString("base64url")}\n`;
  else if (process.env.ADMIN_SESSION_SECRET.length < 32) throw new Error("SECRET");
  if (content !== existing) {
    await writeFile(path, content, { mode: 0o600 });
    await chmod(path, 0o600);
  }
  await client.query("COMMIT");
  console.log(migrate ? `Admin ${username} migrated to the users table. Use your existing normal password; old sessions are invalidated.` : `Admin ${username} ${reset ? "password updated" : "created"} in the users table.\n\nUsername: ${username}\nPassword: ${password}\n\nEnter this normal password on /admin/login, never the database hash. Save it securely.`);
  console.log("Restart the server if its session secret or environment settings changed.");
} catch (error) {
  if (client) { try { await client.query("ROLLBACK"); } catch {} }
  const messages = {
    USERNAME: "Username must be 3–64 letters, numbers, underscores, dots or hyphens.",
    DATABASE: "Set DATABASE_URL and run npm run db:migrate first.",
    EXISTS: "This username already exists. To change its password, run npm run admin:setup -- your-username --reset.",
    MISSING_USER: "This username does not exist. Omit --reset to create it.",
    LEGACY: "No valid legacy admin credentials were found. Create an account with npm run admin:setup -- your-username.",
    PASSWORD_LENGTH: "Password must contain 12–256 characters.",
    PASSWORD_CONFIRMATION: "Passwords did not match. No account was changed.",
    SECRET: "ADMIN_SESSION_SECRET must contain at least 32 characters.",
  };
  console.error(messages[error.message] || "Admin setup failed. Check database connectivity and run npm run db:migrate. Credentials were not logged.");
  process.exitCode = 1;
} finally { if (client) await client.end(); }
