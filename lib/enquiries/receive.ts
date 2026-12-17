import "server-only";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { checkEnquiryApiCredentials } from "./api-auth";
import { consumeEnquiryLimit, saveEnquiry } from "./db";
import { enquiryJson, readEnquiryJson, RequestError } from "./http";
import { verifyMathCaptcha } from "./captcha";
import { validateEnquiry } from "./validation";

async function limit(key: string, maximum: number, seconds: number) {
  const result = await consumeEnquiryLimit(key, maximum, seconds);
  return result.allowed ? null : enquiryJson({ error: "Too many enquiries. Please try again later." }, 429, { "Retry-After": String(result.retryAfter) });
}

export async function receiveEnquiry(request: Request, source: "api" | "website") {
  try {
    if (source === "api") {
      const credentials = checkEnquiryApiCredentials(request.headers);
      if (credentials === "unconfigured") return enquiryJson({ error: "The submission API is not configured." }, 503);
      if (credentials !== "valid") return enquiryJson({ error: "Invalid API credentials." }, 401);
    } else {
      const configured = process.env.FORMS_APP_ORIGIN;
      if (!configured && process.env.NODE_ENV === "production") throw new RequestError(503, "Online enquiries are temporarily unavailable. Please contact the garage.");
      const origin = configured || new URL(request.url).origin;
      const parsedOrigin = new URL(origin);
      if (parsedOrigin.origin !== origin || (process.env.NODE_ENV === "production" && parsedOrigin.protocol !== "https:")) throw new RequestError(503, "Online enquiries are temporarily unavailable. Please contact the garage.");
      if (request.headers.get("origin") !== origin) return enquiryJson({ error: "Request origin is not allowed." }, 403);
    }

    const input = await readEnquiryJson(request);
    if (!input || typeof input !== "object" || Array.isArray(input)) return enquiryJson({ error: "Send a JSON object." }, 400);
    const values = { ...input } as Record<string, unknown>;
    const captchaId = values.captchaId;
    const captchaAnswer = values.captchaAnswer;
    if (source === "website") {
      if (values.website !== undefined && values.website !== "") return enquiryJson({ error: "Unable to accept this enquiry." }, 400);
      delete values.website;
      delete values.captchaId;
      delete values.captchaAnswer;
    }
    const validated = validateEnquiry(values);
    if (validated.errors) return enquiryJson({ error: "Please check the form fields.", errors: validated.errors }, 400);

    const limited = source === "api" ? await limit("api:global", 100, 60) : await limit("website:global", 100, 900);
    if (limited) return limited;
    if (source === "website") {
      const header = process.env.FORMS_TRUSTED_IP_HEADER;
      // Configure only a header your trusted edge overwrites. Never trust an
      // arbitrary client-supplied forwarding header by default.
      const address = header ? request.headers.get(header)?.split(",")[0].trim() : undefined;
      if (address && isIP(address) && process.env.DATABASE_URL) {
        const fingerprint = createHmac("sha256", process.env.DATABASE_URL).update(address).digest("hex");
        const perAddress = await limit(`website:ip:${fingerprint}`, 5, 900);
        if (perAddress) return perAddress;
      }
      await verifyMathCaptcha(captchaId, captchaAnswer);
    }
    const saved = await saveEnquiry(validated.enquiry, source);
    return enquiryJson({ success: true, ...saved }, 201);
  } catch (error) {
    if (error instanceof RequestError) return enquiryJson({ error: error.message }, error.status);
    // Do not expose database connection strings, query details or credentials.
    return enquiryJson({ error: "Unable to save your enquiry right now. Please try again later." }, 503);
  }
}
