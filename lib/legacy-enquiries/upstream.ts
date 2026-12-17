import "server-only";
import { parseLegacyTable } from "./table";

export class LegacyResponseError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export async function fetchLegacyEnquiries(password: string) {
  const endpoint = process.env.LEGACY_ENQUIRIES_URL || "http://www.a2zmottesting.co.uk/android/apis/display_data.php";
  const url = new URL(endpoint);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error("Invalid endpoint configuration");
  const response = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "text/html" },
    body: new URLSearchParams({ password }), cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(20_000),
  });
  if (response.status === 401 || response.status === 403) throw new LegacyResponseError(401, "Invalid password. Please try again.");
  if (!response.ok || !response.body) throw new LegacyResponseError(502, "The enquiries service is unavailable. Please try again.");
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 5 * 1024 * 1024) throw new LegacyResponseError(502, "The enquiries response is too large to display. Contact your administrator.");
      chunks.push(value);
    }
  } finally { await reader.cancel(); }
  const html = Buffer.concat(chunks).toString("utf8");
  const table = parseLegacyTable(html);
  if (!table) {
    if (/invalid password|incorrect password|wrong password|access denied|unauthori[sz]ed/i.test(html)) throw new LegacyResponseError(401, "Invalid password. Please try again.");
    throw new LegacyResponseError(502, "The service did not return an enquiries table. Please contact your administrator.");
  }
  return table;
}
