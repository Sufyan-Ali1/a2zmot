"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useExternalEnquiries } from "../EnquiriesProvider";
import { LEGACY_PAGE_SIZE, paginateLegacyTable } from "@/lib/legacy-enquiries/pagination";
import styles from "./page.module.css";

const pageHref = (page: number) => page === 1 ? "/android/apis/display_data" : `/android/apis/display_data?page=${page}`;

export function EnquiriesTable() {
  const router = useRouter();
  const params = useSearchParams();
  const { table, setTable, ready, storageError, getRefreshPassword, setRefreshPassword } = useExternalEnquiries();
  const tableScroll = useRef<HTMLDivElement>(null);
  const passwordDialog = useRef<HTMLDialogElement>(null);
  const refreshBusy = useRef(false);
  const refreshRequest = useRef<AbortController | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState("");
  const data = table ? paginateLegacyTable(table, params.getAll("page")) : null;

  useEffect(() => {
    if (ready && !table) router.replace("/android/apis/login");
  }, [table, ready, router]);
  useEffect(() => {
    tableScroll.current?.scrollTo({ top: 0, left: 0 });
  }, [data?.page]);
  useEffect(() => () => refreshRequest.current?.abort(), []);

  async function fetchFreshData(password: string) {
    if (refreshBusy.current) return;
    refreshBusy.current = true;
    setRefreshing(true);
    setRefreshError("");
    const controller = new AbortController();
    refreshRequest.current = controller;
    try {
      const response = await fetch("/api/android/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }), cache: "no-store",
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30_000)]),
      });
      const result = await response.json();
      if (controller.signal.aborted) return;
      if (!response.ok || result.success !== true) {
        if (response.status === 401) {
          setRefreshPassword(null);
          if (!passwordDialog.current?.open) passwordDialog.current?.showModal();
        }
        setRefreshError(result.error || "Unable to refresh enquiries. Please try again.");
        return;
      }
      if (!result.data || !Array.isArray(result.data.headers) || !Array.isArray(result.data.rows)) {
        setRefreshError("The service returned an unexpected response. Your current enquiries are still displayed.");
        return;
      }
      setTable(result.data);
      setRefreshPassword(password);
      passwordDialog.current?.close();
      tableScroll.current?.scrollTo({ top: 0, left: 0 });
    } catch {
      if (!controller.signal.aborted) setRefreshError("Unable to refresh enquiries. Your current data is still displayed. Please try again.");
    } finally {
      refreshBusy.current = false;
      setRefreshing(false);
      refreshRequest.current = null;
    }
  }

  function refresh() {
    if (refreshBusy.current) return;
    setRefreshError("");
    const password = getRefreshPassword();
    if (password) void fetchFreshData(password);
    else passwordDialog.current?.showModal();
  }

  function refreshWithPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    if (password && event.currentTarget.reportValidity()) void fetchFreshData(password);
  }

  if (!data) return <main className={styles.loading} role="status">{ready ? "Opening sign in…" : "Loading enquiries…"}</main>;
  const first = data.total ? (data.page - 1) * LEGACY_PAGE_SIZE + 1 : 0;
  const last = Math.min(data.page * LEGACY_PAGE_SIZE, data.total);
  const pages = [...new Set([1, data.page - 1, data.page, data.page + 1, data.pageCount])].filter(page => page >= 1 && page <= data.pageCount).sort((a, b) => a - b);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}><Image src="/images/brand/a2z-mot-logo.png" alt="" width={36} height={37} /><span>A2Z MOT<small>TEAM ENQUIRIES</small></span></Link>
        <div className={styles.headerActions}><Link href="/">View website <span aria-hidden="true">↗</span></Link><button type="button" onClick={() => { refreshRequest.current?.abort(); setTable(null); router.replace("/android/apis/login"); }}>Sign out</button></div>
      </header>
      <main className={styles.content}>
        <div className={styles.heading}><p>TEAM WORKSPACE</p><h1>Customer enquiries</h1></div>
        <section className={styles.card} aria-labelledby="table-title">
          <div className={styles.toolbar}>
            <div><h2 id="table-title">All enquiries <span>{data.total}</span></h2><p className={styles.refreshStatus} role="status">{refreshing ? "Fetching the latest enquiries…" : ""}</p>{refreshError && <p className={styles.refreshError} role="alert">{refreshError}</p>}</div>
            <div className={styles.tableActions}>
              <p>{storageError ? "Keep this tab open; refreshing will require sign-in." : "20 entries per page"}</p>
              <button className={styles.refreshButton} type="button" onClick={refresh} disabled={refreshing}>
                <svg className={refreshing ? styles.spinning : undefined} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5" /><path d="M6.1 7a7 7 0 0 1 11.6-1.7L20 8M4 16l2.3 2.7A7 7 0 0 0 17.9 17" /></svg>
                {refreshing ? "Refreshing…" : "Refresh"}
              </button>
              <button className={styles.clearButton} type="button" disabled title="Clear is not connected yet">Clear</button>
            </div>
          </div>
          <div ref={tableScroll} className={styles.tableScroll} tabIndex={0} role="region" aria-label="Enquiry results" aria-busy={refreshing}>
            <table className={styles.table}>
              <caption className={styles.srOnly}>Enquiries, page {data.page} of {data.pageCount}. Twenty entries per page.</caption>
              <thead><tr>{data.headers.map((header, index) => <th scope="col" key={index}>{header}</th>)}</tr></thead>
              <tbody>
                {data.rows.map((row, rowIndex) => <tr key={`${data.page}-${rowIndex}`} data-legacy-row="true">{row.map((cell, colIndex) => <td key={colIndex}>{cell || "—"}</td>)}</tr>)}
                {!data.total && <tr><td colSpan={data.headers.length} className={styles.empty}><h3>No enquiries yet</h3><p>There are no enquiries to display.</p></td></tr>}
              </tbody>
            </table>
          </div>
          <footer className={styles.footer}>
            <p role="status">Showing <strong>{first}–{last}</strong> of <strong>{data.total}</strong> enquiries</p>
            <nav aria-label="Enquiries pagination" className={styles.pagination}>
              {data.page > 1 ? <Link href={pageHref(data.page - 1)} prefetch={false}>Previous</Link> : <span aria-disabled="true">Previous</span>}
              {pages.map((page, index) => <span className={styles.pageGroup} key={page}>{index > 0 && page - pages[index - 1] > 1 && <span className={styles.ellipsis}>…</span>}{page === data.page ? <span aria-current="page" aria-label={`Page ${page}`} className={styles.current}>{page}</span> : <Link href={pageHref(page)} prefetch={false} aria-label={`Page ${page}`}>{page}</Link>}</span>)}
              {data.page < data.pageCount ? <Link href={pageHref(data.page + 1)} prefetch={false}>Next</Link> : <span aria-disabled="true">Next</span>}
            </nav>
          </footer>
        </section>
      </main>
      <dialog ref={passwordDialog} className={styles.passwordDialog} aria-labelledby="refresh-password-title" onCancel={event => { if (refreshing) event.preventDefault(); }} onClose={() => passwordDialog.current?.querySelector("form")?.reset()}>
        <form action="/api/android/login" method="post" onSubmit={refreshWithPassword}>
          <h2 id="refresh-password-title">Refresh enquiries</h2>
          <p>Enter your password to fetch the latest records.</p>
          <label htmlFor="refresh-password">Password</label>
          <input id="refresh-password" name="password" type="password" autoComplete="current-password" required maxLength={256} disabled={refreshing} />
          {refreshError && <p className={styles.refreshError} role="alert">{refreshError}</p>}
          <div className={styles.dialogActions}><button type="button" onClick={() => passwordDialog.current?.close()} disabled={refreshing}>Cancel</button><button type="submit" disabled={refreshing}>{refreshing ? "Refreshing…" : "Refresh enquiries"}</button></div>
        </form>
      </dialog>
    </div>
  );
}
