import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ENQUIRIES_PAGE_SIZE, getAdminEnquiries } from "@/lib/admin/enquiries";
import { enquiriesHref, normalizeEnquirySearch } from "@/lib/admin/enquiry-search";
import { EnquirySearch } from "@/app/admin/EnquirySearch";
import { AdminRefreshButton } from "@/app/admin/AdminRefreshButton";
import styles from "@/app/admin/page.module.css";

export const metadata: Metadata = { title: "Enquiries | A2Z MOT Testing", robots: { index: false, follow: false } };
type SearchParams = Promise<{ page?: string | string[]; search?: string | string[] }>;
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Europe/London" });

export default function AdminPage({ searchParams }: { searchParams: SearchParams }) {
  return <Suspense fallback={<p className={styles.loading} role="status">Loading your enquiries…</p>}><AdminWorkspace searchParams={searchParams} /></Suspense>;
}

async function AdminWorkspace({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const search = normalizeEnquirySearch(params.search);
  const pageHref = (page: number) => enquiriesHref(page, search);
  const { user, data } = await getAdminEnquiries(params.page, search);
  const first = data && data.total ? (data.page - 1) * ENQUIRIES_PAGE_SIZE + 1 : 0;
  const last = data ? Math.min(data.page * ENQUIRIES_PAGE_SIZE, data.total) : 0;
  const pages = data ? [...new Set([1, data.page - 1, data.page, data.page + 1, data.pageCount])].filter((page) => page >= 1 && page <= data.pageCount).sort((a, b) => a - b) : [];
  return (
    <div className={`${styles.container} ${styles.enquiries}`}>
      <section className={styles.welcome} aria-labelledby="enquiries-title">
        <p className={styles.eyebrow}>ADMIN WORKSPACE</p>
        <h1 id="enquiries-title">Customer enquiries</h1>
        <p>Welcome, {user.username}. View enquiries and requested appointment dates in one place.</p>
        <EnquirySearch search={search} />
        {!data ? (
          <div className={styles.error} role="alert"><h2>Unable to load enquiries</h2><p>Please try again. If this continues, contact your administrator.</p><AdminRefreshButton label="Try again" /></div>
        ) : (
          <div className={styles.tableCard}>
            <div className={styles.toolbar}><div><h2>{search ? "Search results" : "All enquiries"} <span className={styles.count}>{data.total}</span></h2><p>Newest submissions first</p></div><div className={styles.tools}><span>10 entries per page</span><AdminRefreshButton /></div></div>
            <div className={styles.tableScroll} role="region" aria-label="Enquiries table" tabIndex={0}>
              <table className={styles.table}>
                <caption className={styles.srOnly}>Customer enquiries, page {data.page} of {data.pageCount}. Ten entries per page.</caption>
                <thead><tr><th scope="col">Customer</th><th scope="col">Phone</th><th scope="col">Reg number</th><th scope="col">Desired date &amp; time</th><th scope="col">Details</th></tr></thead>
                <tbody>
                  {data.entries.map((entry) => {
                    const detail = (key: string) => typeof entry.details[key] === "string" ? entry.details[key] as string : "";
                    const preferredDate = detail("appointmentDate");
                    const preferredTime = detail("appointmentTime");
                    const hasTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(preferredTime);
                    const parsedDate = new Date(`${preferredDate}T12:00:00Z`);
                    return (
                      <tr key={entry.id} data-enquiry-id={entry.id}>
                        <th scope="row"><span className={styles.customer}>{entry.full_name}</span><span className={styles.secondary}>{entry.email}</span></th>
                        <td className={styles.phone}>{entry.phone}</td>
                        <td><span className={styles.registration}>{detail("registration") || "—"}</span></td>
                        <td className={styles.date}>{preferredDate && Number.isFinite(parsedDate.getTime()) ? <time dateTime={preferredDate}>{dateFormat.format(parsedDate)}</time> : "Not provided"}<span className={styles.secondary}>{hasTime ? <><time dateTime={preferredTime}>{preferredTime}</time> UK time</> : "Time not provided"}</span></td>

                        <td><Link prefetch={false} href={`/admin/enquiries/${entry.id}?${new URLSearchParams({ page: String(data.page), ...(search ? { search } : {}) })}`} className={styles.viewLink} aria-label={`View enquiry from ${entry.full_name}`}>View enquiry <span aria-hidden="true">→</span></Link></td>
                      </tr>
                    );
                  })}
                  {data.total === 0 && <tr><td colSpan={5} className={styles.empty}><h3>{search ? "No matching enquiries" : "No enquiries yet"}</h3><p>{search ? "Try another name, email, registration or mobile number." : "New form submissions will appear here."}</p></td></tr>}
                </tbody>
              </table>
            </div>
            <div className={styles.tableFooter}>
              <p role="status">Showing <strong>{first}–{last}</strong> of <strong>{data.total}</strong> enquiries</p>
              <nav aria-label="Enquiries pagination" className={styles.pagination}>
                {data.page > 1 ? <Link prefetch={false} href={pageHref(data.page - 1)} className={styles.pageLink}>Previous</Link> : <span aria-disabled="true" className={styles.disabledPage}>Previous</span>}
                {pages.map((page, index) => <span className={styles.pageGroup} key={page}>{index > 0 && page - pages[index - 1] > 1 && <span className={styles.ellipsis} aria-hidden="true">…</span>}{page === data.page ? <span aria-current="page" aria-label={`Page ${page}`} className={styles.currentPage}>{page}</span> : <Link prefetch={false} href={pageHref(page)} aria-label={`Page ${page}`} className={styles.pageLink}>{page}</Link>}</span>)}
                {data.page < data.pageCount ? <Link prefetch={false} href={pageHref(data.page + 1)} className={styles.pageLink}>Next</Link> : <span aria-disabled="true" className={styles.disabledPage}>Next</span>}
              </nav>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
