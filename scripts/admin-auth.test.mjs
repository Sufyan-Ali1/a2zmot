import assert from "node:assert/strict";
import { createHash, randomBytes, randomUUID, scryptSync } from "node:crypto";
import { cp, mkdtemp, readFile, rm, stat, symlink, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import test from "node:test";
import pg from "pg";
import { sealData } from "iron-session";
import { SCRYPT_OPTIONS, verifyPassword } from "../lib/admin/password.ts";

test("setup stores credentials in users, preserves settings, and resets passwords explicitly", { skip: !process.env.TEST_ENQUIRY_DATABASE_URL }, async (t) => {
  const pool = new pg.Pool({ connectionString: process.env.TEST_ENQUIRY_DATABASE_URL });
  const directory = await mkdtemp(join(tmpdir(), "admin-setup-test-"));
  t.after(async () => {
    await pool.query("DELETE FROM users WHERE username = 'test_admin'");
    await pool.end();
    await rm(directory, { recursive: true, force: true });
  });
  await writeFile(join(directory, ".env.local"), "EXISTING_SETTING=preserved\n");
  const setup = (args = []) => spawnSync(process.execPath, [resolve("scripts/setup-admin.mjs"), "test_admin", ...args], {
    cwd: directory, encoding: "utf8", env: { ...process.env, DATABASE_URL: process.env.TEST_ENQUIRY_DATABASE_URL, ADMIN_SESSION_SECRET: "" },
  });
  const result = setup();
  assert.equal(result.status, 0, result.stderr);
  const password = result.stdout.match(/Password: (\S+)/)?.[1];
  assert.ok(password);
  const content = await readFile(join(directory, ".env.local"), "utf8");
  assert.ok(content.includes("EXISTING_SETTING=preserved"));
  assert.ok(content.includes("ADMIN_SESSION_SECRET="));
  assert.ok(!content.includes(password) && !content.includes("ADMIN_PASSWORD_HASH") && !content.includes("ADMIN_USERNAME"));
  const user = (await pool.query("SELECT * FROM users WHERE username = 'test_admin'")).rows[0];
  assert.equal(await verifyPassword(password, user.password_hash), true);
  assert.equal(await verifyPassword(`${password}wrong`, user.password_hash), false);
  assert.equal((await stat(join(directory, ".env.local"))).mode & 0o777, 0o600);
  assert.equal(setup().status, 1);
  assert.equal(await readFile(join(directory, ".env.local"), "utf8"), content);
  const reset = setup(["--reset"]);
  assert.equal(reset.status, 0, reset.stderr);
  const updated = (await pool.query("SELECT * FROM users WHERE username = 'test_admin'")).rows[0];
  assert.equal(updated.id, user.id);
  assert.notEqual(updated.password_hash, user.password_hash);
  assert.equal(await verifyPassword(reset.stdout.match(/Password: (\S+)/)[1], updated.password_hash), true);
  assert.equal(await verifyPassword(password, updated.password_hash), false);

  // Import legacy credentials without replacing an existing database password.
  await pool.query("DELETE FROM users WHERE username = 'test_admin'");
  await writeFile(join(directory, ".env.local"), `${content}ADMIN_USERNAME=test_admin\nADMIN_PASSWORD_HASH='${user.password_hash.replaceAll("$", "\\$")}'\n`);
  const migrated = setup(["--migrate-existing"]);
  assert.equal(migrated.status, 0, migrated.stderr);
  assert.equal((await pool.query("SELECT password_hash FROM users WHERE username = 'test_admin'")).rows[0].password_hash, user.password_hash);
  const migratedEnv = await readFile(join(directory, ".env.local"), "utf8");
  assert.ok(!migratedEnv.includes("ADMIN_USERNAME") && !migratedEnv.includes("ADMIN_PASSWORD_HASH"));
  assert.ok(migratedEnv.includes("EXISTING_SETTING=preserved") && migratedEnv.includes("ADMIN_SESSION_SECRET="));
});

test("admin authentication lifecycle through the real Next.js server", { timeout: 180_000, skip: !process.env.TEST_ENQUIRY_DATABASE_URL }, async (t) => {
  // Copy the current application so this suite can run while the user's own
  // dev server holds the original checkout's Next.js development lock.
  const root = process.cwd();
  const fixture = await mkdtemp(join(root, ".admin-auth-test-"));
  let child;
  t.after(async () => {
    if (child && child.exitCode === null) {
      child.kill("SIGTERM");
      await Promise.race([new Promise((resolve) => child.once("exit", resolve)), delay(5000)]);
      if (child.exitCode === null) child.kill("SIGKILL");
    }
    await rm(fixture, { recursive: true, force: true });
  });
  await Promise.all([
    ...["app", "components", "data", "lib", "tsconfig.json", "package.json", "package-lock.json"].map((path) => cp(join(root, path), join(fixture, path), { recursive: true })),
    symlink(join(root, "node_modules"), join(fixture, "node_modules"), "dir"),
    symlink(join(root, "public"), join(fixture, "public"), "dir"),
  ]);
  const config = await readFile(join(root, "next.config.ts"), "utf8");
  await writeFile(join(fixture, "next.config.ts"), config.replace("turbopack: {", `turbopack: { root: ${JSON.stringify(root)},`));
  const portFinder = createServer();
  await new Promise((resolve, reject) => { portFinder.once("error", reject); portFinder.listen(0, "127.0.0.1", resolve); });
  const port = portFinder.address().port;
  await new Promise((resolve) => portFinder.close(resolve));
  const origin = `http://127.0.0.1:${port}`;
  const apiUser = "test_enquiry_client";
  const apiKey = randomBytes(32).toString("base64url");
  const username = "auth_test_admin";
  const password = randomBytes(24).toString("base64url");
  const salt = randomBytes(16).toString("hex");
  const hash = `scrypt$${salt}$${scryptSync(password, salt, 64, SCRYPT_OPTIONS).toString("hex")}`;
  const secret = randomBytes(48).toString("base64url");
  const userId = randomUUID();
  const pool = new pg.Pool({ connectionString: process.env.TEST_ENQUIRY_DATABASE_URL });
  await pool.query("INSERT INTO users (id, username, password_hash) VALUES ($1, $2, $3)", [userId, username, hash]);
  t.after(async () => { await pool.query("DELETE FROM users WHERE id = $1", [userId]); await pool.end(); });
  let serverOutput = "";
  function startServer() {
    child = spawn(process.execPath, [join(root, "node_modules/next/dist/bin/next"), "dev", "--hostname", "127.0.0.1", "--port", String(port)], {
      cwd: fixture,
      env: { ...process.env, NODE_ENV: "development", NEXT_TELEMETRY_DISABLED: "1", ADMIN_SESSION_SECRET: secret, ADMIN_APP_ORIGIN: origin,
        ...(process.env.TEST_ENQUIRY_DATABASE_URL ? { DATABASE_URL: process.env.TEST_ENQUIRY_DATABASE_URL, FORMS_API_USER: apiUser, FORMS_API_KEY_HASH: createHash("sha256").update(apiKey).digest("hex"), FORMS_APP_ORIGIN: origin, FORMS_TRUSTED_IP_HEADER: "x-test-client-ip" } : {}),
      },
      stdio: ["ignore", "pipe", "pipe"],
    });
    for (const stream of [child.stdout, child.stderr]) stream.on("data", (chunk) => { serverOutput = `${serverOutput}${chunk}`.slice(-6000); });
  }
  startServer();
  let ready = false;
  let retriedUpgradeReminder = false;
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null) {
      if (!retriedUpgradeReminder && serverOutput.includes("Retry the same command")) {
        // Follow the CLI's explicit retry guidance, retaining its receipt in
        // this same fixture. Do not suppress or disable the security reminder.
        retriedUpgradeReminder = true;
        t.diagnostic("Next.js reported a security upgrade recommendation; retrying the same server command once as instructed.");
        startServer();
      } else {
        throw new Error(`Test server exited before becoming ready:\n${serverOutput}`);
      }
    }
    try {
      const response = await fetch(`${origin}/api/admin/session`, { signal: AbortSignal.timeout(1000) });
      if (response.status === 401) {
        // Compile the public page before tests, including any CLI upgrade nudge.
        const page = await fetch(`${origin}/admin/login`, { signal: AbortSignal.timeout(30_000) });
        const html = await page.text();
        if (page.status === 200 && html.includes("Welcome back")) { ready = true; break; }
      }
    } catch { /* Server is still starting. */ }
    await delay(250);
  }
  assert.ok(ready, `Test server must become ready:\n${serverOutput}`);
  const login = async (body, headers = {}) => {
    const response = await fetch(`${origin}/api/admin/login`, {
      method: "POST", headers: { Origin: origin, "Content-Type": "application/json", ...headers }, body: JSON.stringify(body),
    });
    assert.ok(response.status < 500, `Login endpoint failed:\n${serverOutput}`);
    return response;
  };
  const session = (cookie) => fetch(`${origin}/api/admin/session`, { headers: cookie ? { Cookie: cookie } : {} });
  let cookie;

  await t.test("rejects cross-origin, malformed and oversized login requests", async () => {
    assert.equal((await login({ username, password }, { Origin: "https://untrusted.example" })).status, 403);
    assert.equal((await login({ username, password }, { "Content-Type": "text/plain" })).status, 415);
    assert.equal((await login({ username: {}, password })).status, 400);
    assert.equal((await login({ username, password: "x".repeat(5000) })).status, 400);
    const malformed = await fetch(`${origin}/api/admin/login`, { method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: "{" });
    assert.equal(malformed.status, 400);
  });
  await t.test("rejects invalid credentials without setting a session", async () => {
    for (const credentials of [{ username: "wrong_admin", password }, { username, password: "wrong-password" }, { username, password: hash }]) {
      const response = await login(credentials);
      assert.equal(response.status, 401);
      assert.equal(response.headers.get("set-cookie"), null);
      assert.deepEqual(await response.json(), { error: "Invalid username or password." });
    }
  });
  await t.test("creates a private cookie session and opens the protected workspace", async () => {
    const response = await login({ username, password });
    assert.equal(response.status, 200);
    const setCookie = response.headers.get("set-cookie");
    assert.match(setCookie, /HttpOnly/i);
    assert.match(setCookie, /SameSite=Strict/i);
    assert.match(setCookie, /Max-Age=28800/i);
    assert.ok(!setCookie.includes(password));
    cookie = setCookie.split(";")[0];
    const current = await session(cookie);
    assert.equal(current.headers.get("cache-control"), "no-store");
    assert.deepEqual(await current.json(), { user: { username } });
    const protectedPage = await fetch(`${origin}/admin`, { headers: { Cookie: cookie }, signal: AbortSignal.timeout(60_000) });
    const protectedBody = await protectedPage.text();
    assert.ok(protectedBody.includes("Welcome,") && protectedBody.includes(username), `Authenticated workspace should render:\n${serverOutput}`);
    const publicPage = await fetch(`${origin}/admin`, { redirect: "manual" });
    const publicBody = await publicPage.text();
    assert.ok(!publicBody.includes(username));
    assert.ok(publicPage.headers.get("location")?.includes("/admin/login") || publicBody.includes("/admin/login"));
  });
  await t.test("rejects tampered, expired and outdated sessions", async () => {
    const position = Math.floor(cookie.length / 2);
    const tampered = cookie.slice(0, position) + (cookie[position] === "a" ? "b" : "a") + cookie.slice(position + 1);
    assert.equal((await session(tampered)).status, 401);
    const credentialVersion = createHash("sha256").update(`${userId}:${username}:${hash}`).digest("hex");
    for (const data of [
      { userId, username, credentialVersion, expiresAt: Date.now() - 1000 },
      { userId, username, credentialVersion: "old-version", expiresAt: Date.now() + 60_000 },
    ]) {
      const sealed = await sealData(data, { password: secret, ttl: 28800 });
      assert.equal((await session(`a2z_admin_session=${sealed}`)).status, 401);
    }
  });
  await t.test("database account deactivation, deletion and password changes revoke sessions", async () => {
    try {
      await pool.query("UPDATE users SET is_active = false WHERE id = $1", [userId]);
      assert.equal((await session(cookie)).status, 401);
      assert.equal((await login({ username, password })).status, 401);
      await pool.query("UPDATE users SET is_active = true, password_hash = $2 WHERE id = $1", [userId, `scrypt$${"1".repeat(32)}$${"1".repeat(128)}`]);
      assert.equal((await session(cookie)).status, 401);
      await pool.query("DELETE FROM users WHERE id = $1", [userId]);
      assert.equal((await session(cookie)).status, 401);
    } finally {
      await pool.query("INSERT INTO users (id, username, password_hash) VALUES ($1, $2, $3) ON CONFLICT (id) DO UPDATE SET password_hash = EXCLUDED.password_hash, is_active = true", [userId, username, hash]);
    }
    assert.equal((await session(cookie)).status, 200);
  });
  await t.test("logout requires same-origin POST and expires the browser cookie", async () => {
    assert.equal((await fetch(`${origin}/api/admin/logout`, { headers: { Cookie: cookie } })).status, 405);
    assert.equal((await fetch(`${origin}/api/admin/logout`, { method: "POST", headers: { Origin: "https://untrusted.example", Cookie: cookie } })).status, 403);
    assert.equal((await session(cookie)).status, 200);
    const response = await fetch(`${origin}/api/admin/logout`, { method: "POST", headers: { Origin: origin, Cookie: cookie }, redirect: "manual" });
    assert.equal(response.status, 303);
    assert.equal(response.headers.get("location"), `${origin}/admin/login`);
    assert.match(response.headers.get("set-cookie"), /Max-Age=0/i);
    assert.equal((await session()).status, 401);
  });
  await t.test("throttles repeated attempts even when the submitted username changes", async () => {
    let response;
    for (let i = 0; i < 10; i++) {
      response = await login({ username: `wrong_${i}`, password: "wrong-password" });
      if (response.status === 429) break;
      assert.equal(response.status, 401);
    }
    assert.equal(response.status, 429);
    assert.ok(Number(response.headers.get("retry-after")) > 0);
    assert.equal((await login({ username, password })).status, 429);
  });
  if (process.env.TEST_ENQUIRY_DATABASE_URL) {
    const { runEnquiryCases } = await import("./enquiry-cases.mjs");
    await runEnquiryCases(t, { origin, apiUser, apiKey, databaseUrl: process.env.TEST_ENQUIRY_DATABASE_URL, cookie });
  }
});
