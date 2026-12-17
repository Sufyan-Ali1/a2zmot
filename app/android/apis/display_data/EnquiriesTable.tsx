"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useExternalEnquiries } from "../EnquiriesProvider";
import { LEGACY_PAGE_SIZE, paginateLegacyTable } from "@/lib/legacy-enquiries/pagination";
import styles from "./page.module.css";

const pageHref = (page: number) => page === 1 ? "/android/apis/display_data" : `/android/apis/display_data?page=${page}`;

export function EnquiriesTable() {
  const router = useRouter();
  const params = useSearchParams();
  const { table, setTable, ready, storageError } = useExternalEnquiries();
  const tableScroll = useRef<HTMLDivElement>(null);
  const data = table ? paginateLegacyTable(table, params.getAll("page")) : null;

  useEffect(() => {
    if (ready && !table) router.replace("/android/apis/login");
  }, [table, ready, router]);
  useEffect(() => {
    tableScroll.current?.scrollTo({ top: 0, left: 0 });
  }, [data?.page]);

  if (!data) return <main className={styles.loading} role="status">{ready ? "Opening sign in…" : "Loading enquiries…"}</main>;
  const first = data.total ? (data.page - 1) * LEGACY_PAGE_SIZE + 1 : 0;
  const last = Math.min(data.page * LEGACY_PAGE_SIZE, data.total);
  const pages = [...new Set([1, data.page - 1, data.page, data.page + 1, data.pageCount])].filter(page => page >= 1 && page <= data.pageCount).sort((a, b) => a - b);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}><Image src="/images/brand/a2z-mot-logo.png" alt="" width={36} height={37} /><span>A2Z MOT<small>TEAM ENQUIRIES</small></span></Link>
        <div className={styles.headerActions}><Link href="/">View website <span aria-hidden="true">↗</span></Link><button type="button" onClick={() => { setTable(null); router.replace("/android/apis/login"); }}>Sign out</button></div>
      </header>
      <main className={styles.content}>
        <div className={styles.heading}><p>TEAM WORKSPACE</p><h1>Customer enquiries</h1></div>
        <section className={styles.card} aria-labelledby="table-title">
          <div className={styles.toolbar}><h2 id="table-title">All enquiries <span>{data.total}</span></h2><p>{storageError ? "Keep this tab open; refreshing will require sign-in." : "20 entries per page"}</p></div>
          <div ref={tableScroll} className={styles.tableScroll} tabIndex={0} role="region" aria-label="Enquiry results">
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
    </div>
  );
}
