import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { enquiriesHref, normalizeEnquirySearch } from "@/lib/admin/enquiry-search";
import { getAdminEnquiry } from "@/lib/admin/enquiries";
import shared from "@/app/admin/page.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Enquiry Details | A2Z MOT Testing", robots: { index: false, follow: false } };
type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ page?: string | string[]; from?: string | string[]; search?: string | string[] }> };
const receivedFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" });
const appointmentFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div><dt>{label}</dt><dd>{children}</dd></div>;
}

export default function EnquiryDetailPage(props: Props) {
  return <Suspense fallback={<p className={shared.loading} role="status">Loading enquiry details…</p>}><EnquiryDetails {...props} /></Suspense>;
}

async function EnquiryDetails({ params, searchParams }: Props) {
  const { id } = await params;
  const { entry } = await getAdminEnquiry(id);
  const { page, from, search } = await searchParams;
  const returnPage = typeof page === "string" && /^[1-9]\d{0,8}$/.test(page) ? Number(page) : 1;
  const backHref = from === "overview" ? "/admin" : enquiriesHref(returnPage, normalizeEnquirySearch(search));
  const backLabel = from === "overview" ? "Back to overview" : "Back to enquiries";
  if (!entry) return (
    <div className={shared.container}><section className={styles.content}>
      <Link href={backHref} className={styles.backLink}>← {backLabel}</Link>
      <div className={shared.error} role="alert"><h1>Unable to load enquiry</h1><p>Please try again. If this continues, contact your administrator.</p><a href={`/admin/enquiries/${id}?${new URLSearchParams({ page: String(returnPage), ...(normalizeEnquirySearch(search) ? { search: normalizeEnquirySearch(search) } : {}), ...(from === "overview" ? { from: "overview" } : {}) })}`}>Try again →</a></div>
    </section></div>
  );

  const details = entry.details && typeof entry.details === "object" ? entry.details : {};
  const detail = (key: string) => typeof details[key] === "string" ? details[key] as string : "";
  const choices = (key: string) => Array.isArray(details[key]) ? (details[key] as unknown[]).filter((item) => typeof item === "string").join(", ") : "";
  const requestedDate = detail("appointmentDate");
  const requestedTime = detail("appointmentTime");
  const hasTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(requestedTime);
  const parsedDate = new Date(`${requestedDate}T12:00:00Z`);
  const hasAppointment = !!requestedDate && Number.isFinite(parsedDate.getTime());
  const businessName = detail("businessName");
  const vehicleTypes = choices("vehicleTypes");
  const services = choices("services");
  const phoneNumber = entry.phone.replace(/[^\d+]/g, "");
  const callHref = /^\+?\d{5,20}$/.test(phoneNumber) ? `tel:${phoneNumber}` : null;
  const emailHref = `mailto:${encodeURIComponent(entry.email)}`;
  return (
    <div className={shared.container}>
      
      <section className={styles.content} aria-labelledby="detail-title" data-enquiry-detail-id={entry.id}>
        <Link href={backHref} className={styles.backLink}><span aria-hidden="true">←</span> {backLabel}</Link>
        <div className={styles.heading}>
          <div><p className={shared.eyebrow}>CUSTOMER ENQUIRY</p><h1 id="detail-title">Enquiry details</h1><p className={styles.subtitle}>Everything you need to review the customer’s request.</p></div>

        </div>
        <div className={styles.layout}>
          <div className={styles.mainColumn}>
            <section className={styles.card} aria-labelledby="customer-title">
              <h2 id="customer-title">Customer information</h2>
              <div className={styles.profile}><div className={styles.avatar} aria-hidden="true">{entry.full_name.trim().slice(0, 1).toUpperCase() || "?"}</div><div><p className={styles.customerName}>{entry.full_name}</p><p className={styles.customerCaption}>{entry.type === "fleet" ? "Fleet enquiry" : "Contact enquiry"}</p></div></div>
              <dl className={styles.fields}><Field label="Email address"><a href={emailHref}>{entry.email}</a></Field><Field label="Phone number">{callHref ? <a href={callHref}>{entry.phone}</a> : entry.phone}</Field></dl>
            </section>
            <section className={`${styles.card} ${styles.messageCard}`} aria-labelledby="message-title"><h2 id="message-title">Customer message</h2><div className={styles.message} role="region" aria-labelledby="message-title" tabIndex={0}>{entry.message || "No additional message was provided."}</div></section>
            {(businessName || vehicleTypes || services) && <section className={styles.card} aria-labelledby="fleet-title"><h2 id="fleet-title">Fleet information</h2><dl className={styles.fields}><Field label="Business name">{businessName || "Not provided"}</Field><Field label="Vehicle types">{vehicleTypes || "Not provided"}</Field><Field label="Services required">{services || "Not provided"}</Field></dl></section>}
          </div>
          <aside className={styles.sidebar} aria-label="Enquiry summary">
            <section className={styles.card} aria-labelledby="vehicle-title">
              <h2 id="vehicle-title">Vehicle &amp; appointment</h2>
              <dl className={styles.fields}><Field label="Vehicle registration"><span className={styles.registration}>{detail("registration") || "Not provided"}</span></Field><Field label="Postcode">{detail("postcode") || "Not provided"}</Field><Field label="Requested date">{hasAppointment ? <time dateTime={requestedDate}>{appointmentFormat.format(parsedDate)}</time> : "Not provided"}</Field><Field label="Requested time">{hasTime ? <><time dateTime={requestedTime}>{requestedTime}</time><span className={styles.timezone}>UK local time</span></> : "Not provided"}</Field></dl>
              {hasAppointment && <p className={styles.dateNote}><span aria-hidden="true">ⓘ</span> The requested date and time are subject to availability and confirmation.</p>}
            </section>
            <section className={styles.card}><h2>Enquiry overview</h2><dl className={`${styles.fields} ${styles.overview}`}><Field label="Received"><time dateTime={entry.created_at.toISOString()}>{receivedFormat.format(entry.created_at)}</time><span className={styles.timezone}>London time</span></Field><Field label="Submitted via">{entry.source === "website" ? "Website form" : "API"}</Field><Field label="Reference"><span className={styles.reference}>{entry.id}</span></Field></dl></section>
          </aside>
        </div>
      </section>
    </div>
  );
}
