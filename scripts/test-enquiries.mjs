import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

// Disposable local cluster only: this runner never connects to DATABASE_URL.
const directory = await mkdtemp("/tmp/a2z-enquiry-pg-");
const data = join(directory, "data");
const password = randomBytes(32).toString("hex");
const passwordFile = join(directory, "password");
await writeFile(passwordFile, password, { mode: 0o600 });
const run = (command, args, options = {}) => {
  const result = spawnSync(command, args, { encoding: "utf8", ...options });
  if (result.status !== 0) throw new Error(`${command} failed. ${result.error?.message || result.stderr || ""}`);
  return result;
};
let started = false;
let container;
try {
  const finder = createServer();
  await new Promise((resolve, reject) => { finder.once("error", reject); finder.listen(0, "127.0.0.1", resolve); });
  const port = finder.address().port;
  await new Promise((resolve) => finder.close(resolve));
  if (spawnSync("postgres", ["--version"]).status === 0) {
    run("initdb", ["-D", data, "-U", "enquiry_test", "--auth-host=scram-sha-256", "--auth-local=scram-sha-256", `--pwfile=${passwordFile}`, "--no-locale", "-E", "UTF8"]);
    run("pg_ctl", ["-D", data, "-l", join(directory, "postgres.log"), "-o", `-h 127.0.0.1 -p ${port} -k ${directory}`, "-w", "start"]);
    started = true;
  } else {
    container = `a2z-enquiries-test-${randomBytes(6).toString("hex")}`;
    run("docker", ["run", "--detach", "--rm", "--name", container, "--publish", `127.0.0.1:${port}:5432`, "--env", "POSTGRES_USER=enquiry_test", "--env", "POSTGRES_PASSWORD", "postgres:18-alpine"], { env: { ...process.env, POSTGRES_PASSWORD: password } });
    let ready = false;
    for (let attempt = 0; attempt < 60; attempt++) {
      if (spawnSync("docker", ["exec", container, "pg_isready", "--host=127.0.0.1", "--username=enquiry_test"], { stdio: "ignore" }).status === 0) { ready = true; break; }
      await delay(500);
    }
    if (!ready) throw new Error("Disposable PostgreSQL container did not become ready.");
  }
  const databaseUrl = `postgresql://enquiry_test:${password}@127.0.0.1:${port}/postgres`;
  run(process.execPath, ["scripts/migrate-enquiries.mjs"], { env: { ...process.env, DATABASE_URL: databaseUrl } });
  // Running the migration twice also verifies it can be safely rerun.
  run(process.execPath, ["scripts/migrate-enquiries.mjs"], { env: { ...process.env, DATABASE_URL: databaseUrl } });
  const result = spawnSync(process.execPath, ["--experimental-strip-types", "--test", "scripts/admin-auth.test.mjs", "scripts/enquiry-setup.test.mjs", "scripts/enquiry-payload.test.mjs", "scripts/enquiry-success.test.mjs"], {
    env: { ...process.env, TEST_ENQUIRY_DATABASE_URL: databaseUrl }, stdio: "inherit",
  });
  process.exitCode = result.status ?? 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  if (started) spawnSync("pg_ctl", ["-D", data, "-m", "immediate", "-w", "stop"], { stdio: "ignore" });
  if (container) spawnSync("docker", ["rm", "--force", "--volumes", container], { stdio: "ignore" });
  await rm(directory, { recursive: true, force: true });
}
