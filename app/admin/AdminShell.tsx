"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminIcon } from "./AdminIcon";
import styles from "./AdminShell.module.css";

export function AdminShell({ username, children }: { username: string; children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const isOverview = pathname === "/admin";
  const isEnquiries = pathname === "/admin/enquiries";
  const title = isOverview ? "Overview" : pathname === "/admin/enquiries" ? "Enquiries" : "Enquiry details";

  useEffect(() => {
    const media = window.matchMedia("(max-width: 899px)");
    const resized = () => { if (!media.matches) setMobileOpen(false); };
    media.addEventListener("change", resized);
    return () => media.removeEventListener("change", resized);
  }, []);

  function closeMenu() { setMobileOpen(false); mobileButton.current?.focus(); }
  function openMenu() {
    setMobileOpen(true);
    window.requestAnimationFrame(() => sidebar.current?.querySelector<HTMLButtonElement>("button")?.focus());
  }

  return (
    <div className={`${styles.frame} ${collapsed ? styles.collapsed : ""}`}>
      {mobileOpen && <button className={styles.overlay} type="button" aria-label="Close navigation" onClick={closeMenu} tabIndex={-1} />}
      <aside ref={sidebar} id="admin-sidebar" className={`${styles.sidebar} ${mobileOpen ? styles.mobileOpen : ""}`} aria-label="Admin sidebar" onKeyDown={(event) => {
        if (!mobileOpen) return;
        if (event.key === "Escape") { event.preventDefault(); closeMenu(); }
        if (event.key === "Tab") {
          const items = [...(sidebar.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') || [])].filter((item) => item.offsetParent !== null);
          const first = items[0]; const last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
          if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        }
      }}>
        <div className={styles.brandRow}>
          <Link href="/admin" className={styles.brand} aria-label="A2Z MOT admin overview" onClick={() => setMobileOpen(false)}><Image src="/images/brand/a2z-mot-logo.png" alt="" width={36} height={37} /><span className={styles.brandText}>A2Z MOT<small>ADMINISTRATION</small></span></Link>
          <button type="button" className={`${styles.iconButton} ${styles.mobileClose}`} onClick={closeMenu} aria-label="Close sidebar"><AdminIcon name="close" /></button>
        </div>
        <nav aria-label="Admin navigation" className={styles.navigation}>
          <p className={styles.navHeading}>WORKSPACE</p>
          <Link href="/admin" prefetch={false} className={`${styles.navLink} ${isOverview ? styles.active : ""}`} aria-current={isOverview ? "page" : undefined} aria-label="Overview" title="Overview" onClick={() => setMobileOpen(false)}><AdminIcon name="overview" /><span className={styles.navLabel}>Overview</span></Link>
          <Link href="/admin/enquiries" prefetch={false} className={`${styles.navLink} ${!isOverview ? styles.active : ""}`} aria-current={!isOverview ? "page" : undefined} aria-label="Enquiries" title="Enquiries" onClick={() => setMobileOpen(false)}><AdminIcon name="enquiries" /><span className={styles.navLabel}>Enquiries</span></Link>
        </nav>
        <div className={styles.sidebarNote}><p>Your customer workspace</p><span>Keep every enquiry in one place.</span></div>
        <div className={styles.account}><span className={styles.avatar} aria-hidden="true">{username.slice(0, 1).toUpperCase()}</span><div className={styles.accountText}><strong>{username}</strong><span>Administrator</span></div><form action="/api/admin/logout" method="post"><button type="submit" className={styles.iconButton} aria-label="Sign out" title="Sign out"><AdminIcon name="logout" size={17} /></button></form></div>
      </aside>
      <div className={styles.workspace} inert={mobileOpen}>
        <header className={styles.topbar}>
          <div className={styles.breadcrumb}><button type="button" className={`${styles.iconButton} ${styles.desktopToggle}`} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} aria-controls="admin-sidebar" onClick={() => setCollapsed((value) => !value)}><AdminIcon name="panel" /></button><button ref={mobileButton} type="button" className={`${styles.iconButton} ${styles.mobileToggle}`} aria-label="Open navigation" aria-expanded={mobileOpen} aria-controls="admin-sidebar" onClick={openMenu}><AdminIcon name="menu" /></button><span className={styles.breadcrumbParent}>Workspace <span aria-hidden="true">/</span></span><strong>{title}</strong></div>
          <a href="/" target="_blank" rel="noopener noreferrer" className={styles.websiteLink}>View website <AdminIcon name="external" size={14} /></a>
        </header>
        <main id="admin-main" className={`${styles.scrollArea} ${isEnquiries ? styles.fixedScrollArea : ""}`}><div className={`${styles.content} ${isEnquiries ? styles.fixedContent : ""}`}>{children}</div></main>
      </div>
    </div>
  );
}
