export function normalizeEnquirySearch(value: string | string[] | undefined) {
  return typeof value === "string" ? value.trim().slice(0, 200) : "";
}

export function enquiriesHref(page: number, search = "") {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (search) params.set("search", search);
  return `/admin/enquiries${params.size ? `?${params}` : ""}`;
}
