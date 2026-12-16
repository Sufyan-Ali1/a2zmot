"use client";

import { useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { enquiriesHref, normalizeEnquirySearch } from "@/lib/admin/enquiry-search";
import styles from "./page.module.css";

export function EnquirySearch({ search }: { search: string }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const desiredSearch = useRef<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  useEffect(() => {
    if (pending) return;
    // Keep new typing intact when an earlier search response arrives.
    if (desiredSearch.current !== null) {
      if (desiredSearch.current === search) desiredSearch.current = null;
      return;
    }
    if (input.current) input.current.value = search;
  }, [search, pending]);

  return (
    <div role="search" className={styles.searchForm}>
      <label htmlFor="enquiry-search">Search enquiries</label>
      <div className={styles.searchControls}>
        <input ref={input} id="enquiry-search" type="search" name="search" defaultValue={search} maxLength={200}
          placeholder="Name, email, registration or mobile number" aria-describedby="enquiry-search-status"
          onChange={(event) => {
            if (timer.current) clearTimeout(timer.current);
            const value = normalizeEnquirySearch(event.target.value);
            desiredSearch.current = value;
            timer.current = setTimeout(() => {
              timer.current = null;
              startTransition(() => router.replace(enquiriesHref(1, value), { scroll: false }));
            }, 350);
          }} />
        <span id="enquiry-search-status" className={styles.searchStatus} role="status">{pending ? "Searching…" : ""}</span>
      </div>
    </div>
  );
}
