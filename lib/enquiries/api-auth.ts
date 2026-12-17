import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

export function checkEnquiryApiCredentials(headers: Headers): "valid" | "invalid" | "unconfigured" {
  const user = process.env.FORMS_API_USER;
  const keyHash = process.env.FORMS_API_KEY_HASH;
  if (!user || !/^[a-zA-Z0-9_.-]{3,64}$/.test(user) || !keyHash || !/^[a-f0-9]{64}$/.test(keyHash)) return "unconfigured";
  const suppliedUser = headers.get("x-api-user") || "";
  const suppliedKey = headers.get("x-api-key") || "";
  if (!suppliedUser || suppliedUser.length > 64 || suppliedKey.length < 32 || suppliedKey.length > 256) return "invalid";
  const digest = (value: string) => createHash("sha256").update(value).digest();
  const userMatches = timingSafeEqual(digest(suppliedUser), digest(user));
  const keyMatches = timingSafeEqual(digest(suppliedKey), Buffer.from(keyHash, "hex"));
  return userMatches && keyMatches ? "valid" : "invalid";
}
