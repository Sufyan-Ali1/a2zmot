import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PasswordLoginForm } from "./PasswordLoginForm";
import styles from "@/app/admin/login/page.module.css";

export const metadata: Metadata = {
  title: "Enquiries Login | A2Z MOT Testing",
  description: "Sign in to view A2Z MOT Testing enquiries.",
  robots: { index: false, follow: false },
};

export default function EnquiriesLoginPage() {
  return (
    <main className={styles.page}>
      <section className={styles.brandPanel} aria-label="A2Z MOT enquiries">
        <Image className={styles.backdrop} src="/images/mot/technician-underbody-inspection.jpg" alt="" fill sizes="(max-width: 800px) 100vw, 48vw" />
        <div className={styles.brandContent}>
          <Link href="/" className={styles.logoLink} aria-label="A2Z MOT Testing home">
            <Image src="/images/brand/a2z-mot-logo.png" alt="" width={60} height={62} className={styles.logo} />
            <span className={styles.logoText}>A2Z MOT<span>TESTING &amp; SERVICING</span></span>
          </Link>
          <div className={styles.brandMessage}>
            <span className={styles.eyebrow}><span /> TEAM ENQUIRIES</span>
            <h2>Every enquiry.<br />A new conversation.</h2>
            <p>Access customer enquiries and help our team deliver great service.</p>
            <div className={styles.brandRule} />
            <div className={styles.brandCaption}><span>A2Z MOT Testing</span><span>Bishop’s Stortford</span></div>
          </div>
          <p className={styles.brandFooter}>MOT testing. Vehicle servicing. Fleet support.</p>
        </div>
      </section>
      <section className={styles.loginPanel} aria-labelledby="team-login-title">
        <Link href="/" className={styles.backLink}><span aria-hidden="true">←</span> Back to website</Link>
        <div className={styles.loginContent}>
          <div className={styles.lockBadge} aria-hidden="true">
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="10" width="14" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></svg>
          </div>
          <p className={styles.kicker}>ENQUIRIES PORTAL</p>
          <h1 id="team-login-title">Welcome back</h1>
          <p className={styles.description}>Enter your password to access enquiries.</p>
          <PasswordLoginForm />
          <div className={styles.accessNote}>
            <span className={styles.noteDot} aria-hidden="true" />
            <p>For authorised team members only.<br />Need access? Contact your administrator.</p>
          </div>
        </div>
        <footer className={styles.footer}>A2Z MOT Testing <span aria-hidden="true">·</span> Enquiries</footer>
      </section>
    </main>
  );
}
