import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiriesTable } from "./EnquiriesTable";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Team Enquiries | A2Z MOT Testing", robots: { index: false, follow: false } };

export default function EnquiriesPage() {
  return <Suspense fallback={<main className={styles.loading} role="status">Loading enquiries…</main>}><EnquiriesTable /></Suspense>;
}
