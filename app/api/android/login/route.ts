import type { NextRequest } from "next/server";
import { authJson, isSameOrigin, readLoginBody } from "@/lib/admin/http";
import { beginLegacyLogin } from "@/lib/legacy-enquiries/login-limit";
import { fetchLegacyEnquiries, LegacyResponseError } from "@/lib/legacy-enquiries/upstream";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return authJson({ error: "Request origin is not allowed." }, 403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return authJson({ error: "Send a JSON request." }, 415);
  let input: unknown;
  try { input = await readLoginBody(request); } catch { return authJson({ error: "Invalid request." }, 400); }
  if (!input || typeof input !== "object" || !("password" in input) || typeof input.password !== "string" || !input.password || input.password.length > 256) return authJson({ error: "Enter your password." }, 400);
  const limit = beginLegacyLogin();
  if (!limit.allowed) return authJson({ error: "Too many sign-in attempts. Please try again later." }, 429, { "Retry-After": String(limit.retryAfter) });
  try {
    const table = await fetchLegacyEnquiries(input.password);
    return authJson({ success: true, data: table });
  } catch (error) {
    if (error instanceof LegacyResponseError) return authJson({ error: error.message }, error.status);
    return authJson({ error: "Unable to load enquiries. Please try again later." }, 503);
  } finally { limit.release(); }
}
