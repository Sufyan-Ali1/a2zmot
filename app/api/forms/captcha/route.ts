import { createMathCaptcha } from "@/lib/enquiries/captcha";
import { consumeEnquiryLimit } from "@/lib/enquiries/db";
import { enquiryJson } from "@/lib/enquiries/http";

export async function GET(request: Request) {
  // Reading the request keeps this challenge request-specific with Cache Components.
  if (request.headers.get("sec-fetch-site") === "cross-site") return enquiryJson({ error: "Request origin is not allowed." }, 403);
  try {
    const limit = await consumeEnquiryLimit("captcha:global", 1000, 900);
    if (!limit.allowed) return enquiryJson({ error: "Too many security checks. Please try again later." }, 429, { "Retry-After": String(limit.retryAfter) });
    return enquiryJson(await createMathCaptcha());
  } catch {
    return enquiryJson({ error: "Unable to load the question. Please try again." }, 503);
  }
}
