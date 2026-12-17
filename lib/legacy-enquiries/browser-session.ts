import type { LegacyTable } from "./types";

export const ENQUIRIES_STORAGE_KEY = "a2z.team.enquiries.v1";
export const ENQUIRIES_STORAGE_TTL = 8 * 60 * 60 * 1000;
type SessionStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type Snapshot = { table: LegacyTable | null; ready: boolean; storageError: boolean };
const SERVER_SNAPSHOT: Snapshot = { table: null, ready: false, storageError: false };

function isTable(value: unknown): value is LegacyTable {
  if (!value || typeof value !== "object" || !("headers" in value) || !("rows" in value)) return false;
  const { headers, rows } = value;
  return Array.isArray(headers) && headers.length > 0 && headers.length <= 50
    && headers.every(header => typeof header === "string")
    && Array.isArray(rows) && rows.every(row => Array.isArray(row) && row.length === headers.length && row.every(cell => typeof cell === "string"));
}

// Keep only the rendered response in this tab's session storage. Passwords and
// server authentication secrets are never part of this schema.
export function createEnquiriesStore(storage: () => SessionStorage, now = () => Date.now()) {
  let snapshot = SERVER_SNAPSHOT;
  let expiresAt = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const listeners = new Set<() => void>();
  const publish = (next: Snapshot) => { snapshot = next; listeners.forEach(listener => listener()); };

  function setTable(table: LegacyTable | null) {
    if (timer) clearTimeout(timer);
    expiresAt = table ? now() + ENQUIRIES_STORAGE_TTL : 0;
    let storageError = false;
    try {
      if (table) storage().setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify({ version: 1, expiresAt, table }));
      else storage().removeItem(ENQUIRIES_STORAGE_KEY);
    } catch { storageError = true; }
    publish({ table, ready: true, storageError });
    scheduleExpiry();
  }

  function checkExpiry() {
    if (expiresAt && expiresAt <= now()) setTable(null);
  }

  function scheduleExpiry() {
    if (timer) clearTimeout(timer);
    if (expiresAt && listeners.size) timer = setTimeout(checkExpiry, Math.max(1, expiresAt - now()));
  }

  function restore() {
    try {
      const raw = storage().getItem(ENQUIRIES_STORAGE_KEY);
      if (raw) {
        const saved: unknown = JSON.parse(raw);
        if (saved && typeof saved === "object" && "version" in saved && saved.version === 1
          && "expiresAt" in saved && typeof saved.expiresAt === "number" && Number.isFinite(saved.expiresAt)
          && saved.expiresAt > now() && saved.expiresAt <= now() + ENQUIRIES_STORAGE_TTL
          && "table" in saved && isTable(saved.table)) {
          expiresAt = saved.expiresAt;
          publish({ table: saved.table, ready: true, storageError: false });
          scheduleExpiry();
          return;
        }
      }
    } catch {
      // Invalid JSON or unavailable browser storage must not break the page.
    }
    setTable(null);
  }

  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => SERVER_SNAPSHOT,
    setTable,
    checkExpiry,
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (!snapshot.ready) restore();
      else { checkExpiry(); scheduleExpiry(); }
      return () => { listeners.delete(listener); if (!listeners.size && timer) clearTimeout(timer); };
    },
  };
}
