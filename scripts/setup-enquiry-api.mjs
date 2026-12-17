import { createHash, randomBytes } from "node:crypto";
import { readFile, writeFile, chmod } from "node:fs/promises";
import { resolve } from "node:path";

const user = process.argv[2] || "website";
if (!/^[a-zA-Z0-9_.-]{3,64}$/.test(user)) {
  console.error("API user must be 3–64 letters, numbers, underscores, dots or hyphens.");
  process.exit(1);
}
const path = resolve(".env.local");
let existing = "";
try { existing = await readFile(path, "utf8"); }
catch (error) { if (error.code !== "ENOENT") throw error; }
if (/^\s*(?:export\s+)?FORMS_API_(USER|KEY_HASH)\s*=/m.test(existing)) {
  console.error("API credentials already exist. Remove only FORMS_API_USER and FORMS_API_KEY_HASH to rotate them, then rerun setup.");
  process.exit(1);
}
const key = randomBytes(32).toString("base64url");
const hash = createHash("sha256").update(key).digest("hex");
await writeFile(path, `${existing}${existing.endsWith("\n") || !existing ? "" : "\n"}\n# Enquiry API (server-only)\nFORMS_API_USER=${user}\nFORMS_API_KEY_HASH=${hash}\n`, { mode: 0o600 });
await chmod(path, 0o600);
console.log(`API credentials created.\n\nAPI user: ${user}\nAPI key: ${key}\n\nSave this key in your server's secrets manager. It is displayed once; only its hash is stored.\nRestart Next.js after setup. Never put this key in browser code or a NEXT_PUBLIC_ variable.`);
