import { getAdminUser } from "@/lib/admin/auth";
import { authJson } from "@/lib/admin/http";

export async function GET() {
  const user = await getAdminUser();
  return user ? authJson({ user }) : authJson({ error: "Authentication required." }, 401);
}
