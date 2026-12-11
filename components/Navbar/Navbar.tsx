"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { NavbarProps } from "./Navbar.types";
import styles from "./Navbar.module.css";

export function Navbar({ logo, links, contact, activeHref, navigationLabel, menuLabels, className }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className={[styles.header, className].filter(Boolean).join(" ")}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={styles.container}>
        <Link href={logo.href} className={styles.brand} onClick={() => setIsOpen(false)}>
          <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className={styles.logo} />
        </Link>
        <button
          ref={menuButton}
          type="button"
          className={styles.menuButton}
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={isOpen ? menuLabels.close : menuLabels.open}
          onClick={() => setIsOpen((open) => !open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d={isOpen ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <nav id={menuId} aria-label={navigationLabel} className={`${styles.navigation} ${isOpen ? styles.isOpen : ""}`}>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link} aria-current={activeHref === link.href ? "page" : undefined} onClick={() => setIsOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {contact && (
            <Link href={contact.href} className={styles.contact} aria-current={activeHref === contact.href ? "page" : undefined} onClick={() => setIsOpen(false)}>
              {contact.label}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
