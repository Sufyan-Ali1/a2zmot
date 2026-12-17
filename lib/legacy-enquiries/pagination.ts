import type { LegacyTable } from "./types";

export const LEGACY_PAGE_SIZE = 20;

export function paginateLegacyTable(table: LegacyTable, values: string[]) {
  const total = table.rows.length;
  const pageCount = Math.max(1, Math.ceil(total / LEGACY_PAGE_SIZE));
  const requested = values.length === 1 && /^[1-9]\d{0,8}$/.test(values[0]) ? Number(values[0]) : 1;
  const page = Math.min(requested, pageCount);
  return { headers: table.headers, rows: table.rows.slice((page - 1) * LEGACY_PAGE_SIZE, page * LEGACY_PAGE_SIZE), total, page, pageCount };
}
