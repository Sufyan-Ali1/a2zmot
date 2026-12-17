"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import type { LegacyTable } from "@/lib/legacy-enquiries/types";
import { createEnquiriesStore } from "@/lib/legacy-enquiries/browser-session";

type EnquiriesContext = { table: LegacyTable | null; ready: boolean; storageError: boolean; setTable: (table: LegacyTable | null) => void };
const Context = createContext<EnquiriesContext | null>(null);

export function EnquiriesProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => createEnquiriesStore(() => window.sessionStorage));
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  useEffect(() => {
    window.addEventListener("focus", store.checkExpiry);
    document.addEventListener("visibilitychange", store.checkExpiry);
    return () => {
      window.removeEventListener("focus", store.checkExpiry);
      document.removeEventListener("visibilitychange", store.checkExpiry);
    };
  }, [store]);
  return <Context value={{ ...snapshot, setTable: store.setTable }}>{children}</Context>;
}

export function useExternalEnquiries() {
  const context = useContext(Context);
  if (!context) throw new Error("EnquiriesProvider is required.");
  return context;
}
