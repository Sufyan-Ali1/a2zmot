import { load } from "cheerio";
import type { LegacyTable } from "./types";

// Extract text only. Never render upstream HTML, links, scripts or event handlers.
export function parseLegacyTable(html: string): LegacyTable | null {
  const $ = load(html);
  // A returned password form means sign-in was not accepted, even if the
  // page also contains layout tables.
  if ($('input[type="password"]').length) return null;
  $("script, style, template, noscript, input, button, select, textarea").remove();
  const tables: LegacyTable[] = [];
  for (const table of $("table").toArray()) {
    const tableRows = $(table).find("tr").toArray().filter(row => $(row).closest("table")[0] === table);
    const headerIndex = tableRows.findIndex(row => $(row).children("th").length > 0);
    // The legacy endpoint may use ordinary td cells for its heading row.
    const first = headerIndex >= 0 ? headerIndex : 0;
    if (!tableRows[first]) continue;
    const text = (cell: typeof table) => {
      const copy = $(cell).clone();
      copy.find("br").replaceWith("\n");
      return copy.text().replace(/\u00a0/g, " ").trim();
    };
    const headers = $(tableRows[first]).children("th, td").toArray().map((cell, i) => text(cell) || `Column ${i + 1}`);
    if (!headers.length || headers.length > 50) continue;
    const rows = tableRows.slice(first + 1).filter(row => !$(row).closest("tfoot").length).flatMap(row => {
      const cells = $(row).children("td, th").toArray();
      if (!cells.length || cells.every(cell => cell.tagName === "th")) return [];
      if (cells.length === 1 && /no\s+(?:data|records|enquiries|results|entries)/i.test(text(cells[0]))) return [];
      return [headers.map((_, i) => cells[i] ? text(cells[i]) : "")];
    });
    tables.push({ headers, rows });
  }
  return tables.sort((a, b) => b.rows.length - a.rows.length || b.headers.length - a.headers.length)[0] || null;
}
