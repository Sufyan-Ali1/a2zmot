import { ENQUIRIES_PAGE_SIZE, getAdminEnquiryPage } from "@/lib/admin/enquiries";
import { authJson } from "@/lib/admin/http";

export async function GET(request: Request) {
  const pages = new URL(request.url).searchParams.getAll("page");
  const searches = new URL(request.url).searchParams.getAll("search");
  const result = await getAdminEnquiryPage(pages.length === 1 ? pages[0] : pages.length ? pages : undefined, searches.length === 1 ? searches[0] : undefined);
  if (!result.user) return authJson({ error: "Authentication required." }, 401);
  if (!result.data) return authJson({ error: "Unable to load enquiries. Please try again later." }, 503);

  const { entries, page, pageCount, total } = result.data;
  return authJson({
    success: true,
    data: entries.map((entry) => ({
      id: entry.id,
      type: entry.type,
      fullName: entry.full_name,
      phone: entry.phone,
      email: entry.email,
      message: entry.message,
      details: entry.details,
      status: entry.status,
      source: entry.source,
      createdAt: entry.created_at.toISOString(),
    })),
    pagination: {
      page, pageSize: ENQUIRIES_PAGE_SIZE, total, totalPages: pageCount,
      hasNextPage: page < pageCount, hasPreviousPage: page > 1,
    },
  });
}
