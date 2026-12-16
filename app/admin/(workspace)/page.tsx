import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getAdminOverview } from "@/lib/admin/overview";
import { AdminIcon } from "../AdminIcon";
import type { AdminIconName } from "../AdminIcon";
import { AdminRefreshButton } from "../AdminRefreshButton";
import shared from "../page.module.css";
import styles from "../overview.module.css";

export const metadata: Metadata = { title: "Overview | A2Z MOT Testing", robots: { index: false, follow: false } };
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Europe/London" });

export default function OverviewPage() {
  return <Suspense fallback={<p role="status" className={shared.loading}>Loading overview…</p>}><Overview /></Suspense>;
}

async function Overview() {
  const { user, data } = await getAdminOverview();
  const metrics: { key: string; label: string; value: number; caption: string; icon: AdminIconName; color: string }[] = data ? [
    { key: "total", label: "Total enquiries", value: data.total, caption: "All customer enquiries", icon: "enquiries", color: styles.blue },
    { key: "today", label: "Today’s enquiries", value: data.today, caption: "Received today in London", icon: "calendar", color: styles.sky },
    { key: "week", label: "This week’s enquiries", value: data.thisWeek, caption: "Received since Monday", icon: "week", color: styles.blue },
    { key: "month", label: "This month’s enquiries", value: data.thisMonth, caption: "Received this calendar month", icon: "month", color: styles.sky },
  ] : [];
  return (
    <section aria-labelledby="overview-title">
      <div className={styles.pageHeading}><div><p className={shared.eyebrow}>WORKSPACE OVERVIEW</p><h1 id="overview-title">Overview</h1><p>Welcome, {user.username}. Here’s what’s happening with your customer enquiries.</p></div><AdminRefreshButton /></div>
      {!data ? <div className={shared.error} role="alert"><h2>Unable to load overview</h2><p>Please try again. If this continues, contact your administrator.</p><AdminRefreshButton label="Try again" /></div> : <>
        <div className={styles.metrics}>
          {metrics.map((metric) => <article key={metric.key} className={styles.metric} data-metric={metric.key}><div className={styles.metricTop}><h2>{metric.label}</h2><span className={`${styles.metricIcon} ${metric.color}`}><AdminIcon name={metric.icon} size={17} /></span></div><p className={styles.metricValue} data-count={metric.value}>{metric.value.toLocaleString("en-GB")}</p><p className={styles.caption}>{metric.caption}</p></article>)}
        </div>
        <div className={styles.panels}>
          <section className={styles.recentCard} aria-labelledby="recent-title">
            <div className={styles.panelHeading}><div><h2 id="recent-title">Recent enquiries</h2><p>Your five latest customer submissions</p></div><Link href="/admin/enquiries" prefetch={false}>View all <span aria-hidden="true">→</span></Link></div>
            <div className={shared.tableScroll} role="region" aria-label="Recent enquiries" tabIndex={0}><table className={`${shared.table} ${styles.recentTable}`}><caption className={shared.srOnly}>Five most recent enquiries</caption><thead><tr><th scope="col">Customer</th><th scope="col">Received</th><th scope="col">Details</th></tr></thead><tbody>
              {data.recent.map((entry) => <tr key={entry.id} data-recent-enquiry-id={entry.id}><th scope="row"><span className={shared.customer}>{entry.full_name}</span><span className={shared.secondary}>{entry.email}</span></th><td className={shared.date}><time dateTime={entry.created_at.toISOString()}>{dateFormat.format(entry.created_at)}</time></td><td><Link href={`/admin/enquiries/${entry.id}?from=overview`} prefetch={false} className={styles.detailLink} aria-label={`View enquiry from ${entry.full_name}`}>View <span aria-hidden="true">→</span></Link></td></tr>)}
              {data.total === 0 && <tr><td colSpan={3} className={shared.empty}><h3>No enquiries yet</h3><p>New form submissions will appear here.</p></td></tr>}
            </tbody></table></div>
            <div className={styles.panelFooter}><span>Newest first · London time</span><Link href="/admin/enquiries" prefetch={false}>View all enquiries →</Link></div>
          </section>

        </div>
      </>}
    </section>
  );
}
