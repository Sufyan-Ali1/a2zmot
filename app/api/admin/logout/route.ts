import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/admin/auth";
import { authJson, isSameOrigin } from "@/lib/admin/http";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return authJson({ error: "Request origin is not allowed." }, 403);
  (await cookies()).set(SESSION_COOKIE, "", {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0,
  });
  const response = NextResponse.redirect(new URL("/admin/login", process.env.ADMIN_APP_ORIGIN || request.nextUrl.origin), 303);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
