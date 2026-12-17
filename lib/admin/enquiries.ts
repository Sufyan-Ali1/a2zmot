import "server-only";
import { notFound, redirect } from "next/navigation";
import { getAdminUser } from "./auth";
import { getEnquiryPool } from "@/lib/enquiries/db";
import { normalizeEnquirySearch } from "./enquiry-search";

export const ENQUIRIES_PAGE_SIZE = 10;
export type EnquiryRow = {
  id: string; type: "contact" | "fleet"; full_name: string; phone: string; email: string; message: string;
  details: Record<string, unknown>; status: "NEW" | "IN_PROGRESS" | "CLOSED";
  source: "api" | "website"; created_at: Date;
};

export async function getAdminEnquiryPage(value: string | string[] | undefined, searchValue?: string | string[]) {
  // Authorize before opening a connection; request data is never cached.
  const user = await getAdminUser();
  if (!user) return { user: null, data: null };
  const requestedPage = typeof value === "string" && /^[1-9]\d{0,8}$/.test(value) ? Number(value) : 1;
  const search = normalizeEnquirySearch(searchValue);
  // Literal substring matching: SQL wildcards in user input have no special meaning.
  const compact = search.toLowerCase().replace(/[^a-z0-9]/g, "");
  const digits = search.replace(/\D/g, "");
  const phoneSearch = /^[+\d\s().-]+$/.test(search) ? digits : "";
  const values = search ? [search, compact, phoneSearch] : [];
  const where = search ? `WHERE (
    strpos(lower(full_name), lower($1)) > 0 OR strpos(lower(email), lower($1)) > 0
    OR strpos(lower(phone), lower($1)) > 0
    OR ($2 <> '' AND strpos(regexp_replace(lower(COALESCE(details->>'registration', '')), '[^a-z0-9]', '', 'g'), $2) > 0)
    OR ($3 <> '' AND strpos(regexp_replace(phone, '[^0-9]', '', 'g'), $3) > 0)
  )` : "";
  try {
    const client = await getEnquiryPool().connect();
    try {
      await client.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
      const count = await client.query<{ count: string }>(`SELECT COUNT(*) FROM enquiries ${where}`, values);
      const total = Number(count.rows[0].count);
      const pageCount = Math.max(1, Math.ceil(total / ENQUIRIES_PAGE_SIZE));
      const page = Math.min(requestedPage, pageCount);
      const result = await client.query<EnquiryRow>(
        `SELECT id, type, full_name, phone, email, message, details, status, source, created_at
         FROM enquiries ${where} ORDER BY created_at DESC, id DESC LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
        [...values, ENQUIRIES_PAGE_SIZE, (page - 1) * ENQUIRIES_PAGE_SIZE],
      );
      await client.query("COMMIT");
      return { user, data: { entries: result.rows, total, pageCount, page } };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally { client.release(); }
  } catch {
    // An unavailable database must not look like an empty inbox.
    return { user, data: null };
  }
}

export async function getAdminEnquiries(value: string | string[] | undefined, search?: string | string[]) {
  const result = await getAdminEnquiryPage(value, search);
  if (!result.user) redirect("/admin/login");
  return { user: result.user, data: result.data };
}

export async function getAdminEnquiry(id: string) {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)) notFound();
  let entry: EnquiryRow | undefined;
  try {
    const result = await getEnquiryPool().query<EnquiryRow>(
      `SELECT id, type, full_name, phone, email, message, details, status, source, created_at
       FROM enquiries WHERE id = $1`, [id],
    );
    entry = result.rows[0];
  } catch {
    return { user, entry: null };
  }
  if (!entry) notFound();
  return { user, entry };
}
