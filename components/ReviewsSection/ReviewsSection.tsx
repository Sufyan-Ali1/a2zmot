"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReviewItem } from "../ReviewsGrid/ReviewsGrid.types";
import shared from "../HomeSections/HomeSections.module.css";
import styles from "./ReviewsSection.module.css";

export interface ReviewsSectionProps {
  eyebrow: string;
  title: string;
  action: { label: string; href: string };
  items: readonly ReviewItem[];
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={direction === "left" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} /></svg>;
}

export function ReviewsSection({ eyebrow, title, action, items }: ReviewsSectionProps) {
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;
  const ordered = [...items.slice(index), ...items.slice(0, index)];
  const move = (step: number) => setIndex((current) => (current + step + items.length) % items.length);

  return (
    <section className={`${shared.section} ${shared.blue}`} aria-labelledby="reviews-heading" aria-roledescription="carousel">
      <div className={shared.container}>
        <header className={`${shared.header} ${styles.header}`}>
          <div><p className={shared.eyebrow}>{eyebrow}</p><h2 id="reviews-heading" className={shared.title}>{title}</h2></div>
          {items.length > 1 && <div className={styles.controls}>
            <button type="button" onClick={() => move(-1)} aria-label="Previous review"><Arrow direction="left" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next review"><Arrow direction="right" /></button>
          </div>}
        </header>
        <div className={styles.grid} aria-live="polite" aria-atomic="true">
          {ordered.slice(0, 3).map((item) => (
            <article className={styles.card} key={item.id}>
              <div className={styles.identity}>
                <span className={styles.avatar} aria-hidden="true">{item.avatar}</span>
                <div><h3>{item.name}</h3><p className={styles.subtitle}>{item.subtitle}</p></div>
                <span className={styles.google} aria-hidden="true">G</span>
              </div>
              {item.rating && <div className={styles.stars} role="img" aria-label={`${item.rating} / 5`}>{Array.from({ length: item.rating }, () => "★").join(" ")}</div>}
              <p className={styles.text}>{item.text}</p>
              {item.status && <p className={styles.status}>{item.status}</p>}
            </article>
          ))}
        </div>
        <div className={styles.footer}>
          <div className={styles.dots} aria-label="Choose review">
            {items.map((item, itemIndex) => <button key={item.id} type="button" className={itemIndex === index ? styles.active : undefined} aria-label={`Show review from ${item.name}`} aria-current={itemIndex === index ? "true" : undefined} onClick={() => setIndex(itemIndex)} />)}
          </div>
          <Link href={action.href} className={shared.button}>{action.label}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3h7v7m0-7L10 14m0-11H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6" /></svg></Link>
        </div>
      </div>
    </section>
  );
}
