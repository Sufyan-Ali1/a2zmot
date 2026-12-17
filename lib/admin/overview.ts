import "server-only";
import { requireAdmin } from "./auth";
import { getEnquiryPool } from "@/lib/enquiries/db";
import type { EnquiryRow } from "./enquiries";

export async function getAdminOverview() {
  const user = await requireAdmin();
  try {
    const client = await getEnquiryPool().connect();
    try {
      await client.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
      const result = await client.query<{ total: string; today: string; this_week: string; this_month: string }>(`
        SELECT COUNT(*) AS total,
          COUNT(*) FILTER (WHERE created_at >= (date_trunc('day', NOW() AT TIME ZONE 'Europe/London') AT TIME ZONE 'Europe/London')
            AND created_at < ((date_trunc('day', NOW() AT TIME ZONE 'Europe/London') + INTERVAL '1 day') AT TIME ZONE 'Europe/London')) AS today,
          COUNT(*) FILTER (WHERE created_at >= (date_trunc('week', NOW() AT TIME ZONE 'Europe/London') AT TIME ZONE 'Europe/London')
            AND created_at < ((date_trunc('week', NOW() AT TIME ZONE 'Europe/London') + INTERVAL '1 week') AT TIME ZONE 'Europe/London')) AS this_week,
          COUNT(*) FILTER (WHERE created_at >= (date_trunc('month', NOW() AT TIME ZONE 'Europe/London') AT TIME ZONE 'Europe/London')
            AND created_at < ((date_trunc('month', NOW() AT TIME ZONE 'Europe/London') + INTERVAL '1 month') AT TIME ZONE 'Europe/London')) AS this_month
        FROM enquiries
      `);
      const recent = await client.query<EnquiryRow>(`SELECT id, type, full_name, phone, email, message, details, status, source, created_at
        FROM enquiries ORDER BY created_at DESC, id DESC LIMIT 5`);
      await client.query("COMMIT");
      const row = result.rows[0];
      return { user, data: { total: Number(row.total), today: Number(row.today), thisWeek: Number(row.this_week), thisMonth: Number(row.this_month), recent: recent.rows } };
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally { client.release(); }
  } catch { return { user, data: null }; }
}
