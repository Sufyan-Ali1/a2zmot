import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";
import { buildContactPayload } from "../lib/enquiries/payload.ts";

const source = await readFile(new URL("../components/EnquiryForm/useEnquirySubmission.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;

function makeForm(type) {
  const data = new FormData();
  const fields = { fullName: "Test Customer", phone: "01234567890", email: "customer@example.com", registration: "AB12 CDE", appointmentDate: "9999-12-31", message: "Please contact me", captchaId: "test-question", captchaAnswer: "12", website: "" };
  if (type === "fleet") fields.businessName = "Test Fleet Company";
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return { data, reportValidity: () => true };
}

function renderHook(type, response) {
  const navigations = [];
  const requests = [];
  const context = {
    exports: {}, AbortSignal,
    FormData: class { constructor(form) { return form.data; } },
    require(name) {
      if (name === "react") return { useRef: (value) => ({ current: value }), useState: (value) => [value, () => {}] };
      if (name === "next/navigation") return { useRouter: () => ({ replace: (url) => navigations.push(url) }) };
      if (name === "@/lib/enquiries/payload") return { buildContactPayload };
      throw new Error(`Unexpected dependency: ${name}`);
    },
    async fetch(url, options) {
      requests.push({ url, body: JSON.parse(options.body) });
      if (response instanceof Error) throw response;
      return { ok: response.ok, json: async () => response.body };
    },
  };
  vm.runInNewContext(compiled, context);
  return { hook: context.exports.useEnquirySubmission(type), navigations, requests };
}

test("both forms navigate to confirmation only after saved success and prevent repeat sends", async () => {
  for (const type of ["contact", "fleet"]) {
    const { hook, navigations, requests } = renderHook(type, { ok: true, body: { success: true, id: "saved-enquiry" } });
    const form = makeForm(type);
    await hook.submit(form);
    await hook.submit(form);
    assert.deepEqual(navigations, ["/enquiry-success"]);
    assert.equal(requests.length, 1);
    assert.equal(requests[0].url, "/api/forms/contact");
    if (type === "fleet") assert.ok(requests[0].body.message.includes("Business name: Test Fleet Company"));
  }
});

test("validation, storage, unexpected response and network errors keep the form without redirecting", async () => {
  for (const response of [{ ok: false, body: { error: "Wrong answer" } }, { ok: false, body: { error: "Storage unavailable" } }, { ok: true, body: { success: false } }, new Error("Network error")]) {
    const { hook, navigations, requests } = renderHook("contact", response);
    const form = makeForm("contact");
    await hook.submit(form);
    await hook.submit(form);
    assert.deepEqual(navigations, []);
    assert.equal(requests.length, 2);
    assert.equal(form.data.get("message"), "Please contact me");
  }
});
