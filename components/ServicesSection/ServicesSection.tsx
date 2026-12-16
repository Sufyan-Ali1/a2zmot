import Image from "next/image";
import { PhoneText } from "@/components/PhoneText/PhoneText";
import Link from "next/link";
import type { ServicesSectionProps } from "./ServicesSection.types";
import styles from "./ServicesSection.module.css";
import { InspectionIcon } from "./InspectionIcon";

export function ServicesSection({ eyebrow, title, description, items, detailLabel, action, variant = "default", background, id = "services", note }: ServicesSectionProps) {
  return (
    <section id={id} className={[styles.section, variant !== "default" && styles[variant], background && styles[background]].filter(Boolean).join(" ")} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <header className={styles.intro}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h2 id={`${id}-heading`} className={styles.title}>{title}</h2>
          {description && <p className={styles.description}>{description}</p>}
        </header>
        <div className={styles.grid}>
          {items.map((item) => (
            <article key={item.title} className={styles.card}>
              {item.image ? <Image
                src={item.image.src}
                alt={item.image.alt}
                width={443}
                height={331}
                quality={90}
                sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 45vw, (max-width: 1296px) 30vw, 379px"
                className={styles.image}
              /> : <div className={`${styles.image} ${styles.placeholder}`} aria-hidden="true" />}
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{item.icon && <InspectionIcon name={item.icon} />}{item.title}</h3>
                <p className={styles.cardDescription}>{item.description}</p>
                {item.href && detailLabel && <Link href={item.href} className={styles.button} aria-label={`${detailLabel}: ${item.title}`}>
                  {detailLabel}
                </Link>}
              </div>
            </article>
          ))}
        </div>
        {action && (
          <Link href={action.href} className={`${styles.button} ${styles.allServices} ${action.align === "center" ? styles.centeredAction : ""}`}>
            {action.label}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
        {note && <p className={styles.note}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10v2" /></svg><span><PhoneText text={note} /></span></p>}
      </div>
    </section>
  );
}
