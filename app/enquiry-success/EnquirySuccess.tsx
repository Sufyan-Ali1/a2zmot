"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";

export function EnquirySuccess({ contact }: { contact: { phone: { label: string; href: string }; email: string } }) {
  const router = useRouter();
  const [seconds, setSeconds] = useState(10);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (seconds <= 0) { router.replace("/"); return; }
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [paused, seconds, router]);

  return (
    <section className={styles.section} aria-labelledby="success-title">
      <div className={styles.card}>
        <div className={styles.checkCircle} aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg>
        </div>
        <p className={styles.eyebrow}>THANK YOU FOR GETTING IN TOUCH</p>
        <h1 id="success-title">Enquiry <span>received!</span></h1>
        <p className={styles.description}>Thank you for contacting <strong>A2Z MOT Testing.</strong> Our team will review your enquiry and get back to you.</p>
        <p className={styles.dateNote}>Your requested date is subject to availability and confirmation.</p>

        <div className={styles.contactLinks}>
          <a href={contact.phone.href}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3l1.5 5-2 2a16 16 0 0 0 6.4 6.4l2-2 5 1.5Z" /></svg>
            {contact.phone.label}
          </a>
          <a href={`mailto:${contact.email}`}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg>
            Email us
          </a>
        </div>

        <div className={styles.returnInfo}>
          <p className={styles.countdown}>{paused ? "Automatic return paused" : <>Returning home in <strong>{seconds}</strong> second{seconds === 1 ? "" : "s"}…</>}</p>
          <button type="button" className={styles.pause} onClick={() => setPaused((value) => !value)}>{paused ? "Resume countdown" : "Stay on this page"}</button>
        </div>
        <Link href="/" className={styles.homeLink}><span aria-hidden="true">←</span> Back to home</Link>
      </div>
    </section>
  );
}
