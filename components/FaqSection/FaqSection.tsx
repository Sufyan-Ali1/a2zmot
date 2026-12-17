"use client";

import { useId, useState } from "react";
import { LinkedAddressText } from "@/components/AddressLink/AddressLink";
import type { FaqSectionProps } from "./FaqSection.types";
import styles from "./FaqSection.module.css";

export function FaqSection({ eyebrow, title, description, items, defaultOpenId, className }: FaqSectionProps) {
  const instanceId = useId();
  const [openId, setOpenId] = useState<string | undefined>(defaultOpenId);
  const headingId = `${instanceId}-heading`;

  return (
    <section className={[styles.section, className].filter(Boolean).join(" ")} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.intro}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h2 id={headingId} className={styles.title}>{title}</h2>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        <div className={styles.questions}>
          {items.map((item) => {
            const isOpen = openId === item.id;
            const questionId = `${instanceId}-${item.id}-question`;
            const answerId = `${instanceId}-${item.id}-answer`;

            return (
              <div key={item.id} className={`${styles.item} ${isOpen ? styles.open : ""}`}>
                <h3 className={styles.question}>
                  <button
                    id={questionId}
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenId((current) => current === item.id ? undefined : item.id)}
                  >
                    <span>{item.question}</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      {!isOpen && <path d="M10 4v12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
                    </svg>
                  </button>
                </h3>
                <div id={answerId} role="region" aria-labelledby={questionId} hidden={!isOpen} className={styles.answer}>
                  <p><LinkedAddressText text={item.answer} /></p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
