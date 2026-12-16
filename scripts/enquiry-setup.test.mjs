import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

test("API setup saves a hash, never the key, and refuses silent rotation", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "enquiry-credentials-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const script = resolve("scripts/setup-enquiry-api.mjs");
  const result = spawnSync(process.execPath, [script, "test_integration"], { cwd: directory, encoding: "utf8" });
  assert.equal(result.status, 0);
  const key = result.stdout.match(/API key: (\S+)/)?.[1];
  assert.ok(key && key.length >= 43);
  const content = await readFile(join(directory, ".env.local"), "utf8");
  assert.ok(!content.includes(key));
  assert.ok(content.includes(`FORMS_API_KEY_HASH=${createHash("sha256").update(key).digest("hex")}`));
  assert.equal(spawnSync(process.execPath, [script, "replacement"], { cwd: directory }).status, 1);
  assert.equal(await readFile(join(directory, ".env.local"), "utf8"), content);
});
