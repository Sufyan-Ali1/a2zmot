"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { LegacyTable } from "@/lib/legacy-enquiries/types";
import { createEnquiriesStore } from "@/lib/legacy-enquiries/browser-session";

type EnquiriesContext = {
  table: LegacyTable | null; ready: boolean; storageError: boolean;
  setTable: (table: LegacyTable | null) => void;
  getRefreshPassword: () => string | null;
  setRefreshPassword: (password: string | null) => void;
};
const Context = createContext<EnquiriesContext | null>(null);

export function EnquiriesProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => createEnquiriesStore(() => window.sessionStorage));
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  // This credential is memory-only. It never enters the persisted table cache.
  const refreshPassword = useRef<string | null>(null);
  const getRefreshPassword = useCallback(() => refreshPassword.current, []);
  const setRefreshPassword = useCallback((password: string | null) => { refreshPassword.current = password; }, []);
  const setTable = useCallback((table: LegacyTable | null) => {
    if (!table) refreshPassword.current = null;
    store.setTable(table);
  }, [store]);
  useEffect(() => {
    if (snapshot.ready && !snapshot.table) refreshPassword.current = null;
  }, [snapshot.ready, snapshot.table]);
  useEffect(() => {
    window.addEventListener("focus", store.checkExpiry);
    document.addEventListener("visibilitychange", store.checkExpiry);
    return () => {
      window.removeEventListener("focus", store.checkExpiry);
      document.removeEventListener("visibilitychange", store.checkExpiry);
    };
  }, [store]);
  return <Context value={{ ...snapshot, setTable, getRefreshPassword, setRefreshPassword }}>{children}</Context>;
}

export function useExternalEnquiries() {
  const context = useContext(Context);
  if (!context) throw new Error("EnquiriesProvider is required.");
  return context;
}
