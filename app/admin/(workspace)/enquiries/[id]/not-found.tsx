import Link from "next/link";
import shared from "@/app/admin/page.module.css";
import styles from "./page.module.css";

export default function EnquiryNotFound() {
  return <div className={shared.page}><section className={styles.notFound}><h1>Enquiry not found</h1><p>This enquiry could not be found. Return to the list to view your available enquiries.</p><Link href="/admin/enquiries" className={styles.primaryAction}>Back to enquiries <span aria-hidden="true">→</span></Link></section></div>;
}
