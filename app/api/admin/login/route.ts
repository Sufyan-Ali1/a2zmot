import type { NextRequest } from "next/server";
import { checkAdminCredentials, getAdminConfig, getAdminSession, SESSION_TTL } from "@/lib/admin/auth";
import { authJson, isSameOrigin, readLoginBody } from "@/lib/admin/http";
import { beginLoginAttempt } from "@/lib/admin/login-limit";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return authJson({ error: "Request origin is not allowed." }, 403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return authJson({ error: "Send a JSON request." }, 415);

  let input: unknown;
  try {
    input = await readLoginBody(request);
  } catch {
    return authJson({ error: "Invalid request. Please try again." }, 400);
  }
  if (!input || typeof input !== "object" || !("username" in input) || !("password" in input) || typeof input.username !== "string" || typeof input.password !== "string") {
    return authJson({ error: "Enter your username and password." }, 400);
  }
  const username = input.username.trim();
  const password = input.password;
  if (!/^[a-zA-Z0-9_.-]{3,64}$/.test(username) || password.length === 0 || password.length > 256) {
    return authJson({ error: "Invalid username or password." }, 400);
  }
  try {
    getAdminConfig();
  } catch {
    // Report configuration metadata only, never the secret or login input.
    const secret = process.env.ADMIN_SESSION_SECRET;
    console.error("[admin-login] Session configuration unavailable.", {
      sessionSecretPresent: Boolean(secret),
      sessionSecretLength: secret?.length ?? 0,
      deploymentEnvironment: process.env.VERCEL_ENV || process.env.NODE_ENV || "unknown",
    });
    return authJson({ error: "Admin sign-in has not been configured. Contact your administrator." }, 503);
  }
  const attempt = beginLoginAttempt();
  if (!attempt.allowed) return authJson({ error: "Too many sign-in attempts. Please try again later." }, 429, { "Retry-After": String(attempt.retryAfter) });

  try {
    const user = await checkAdminCredentials(username, password);
    if (!user) return authJson({ error: "Invalid username or password." }, 401);
    const session = await getAdminSession();
    session.userId = user.id;
    session.username = user.username;
    session.credentialVersion = user.credentialVersion;
    session.expiresAt = Date.now() + SESSION_TTL * 1000;
    await session.save();
    return authJson({ success: true });
  } catch {
    return authJson({ error: "Sign-in is temporarily unavailable. Please try again." }, 503);
  } finally {
    attempt.release();
  }
}
