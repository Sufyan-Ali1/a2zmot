import type { ReviewsGridProps } from "./ReviewsGrid.types";
import styles from "./ReviewsGrid.module.css";

function GoogleMark() {
  return (
    <svg className={styles.google} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.62v3h3.89c2.27-2.09 3.53-5.17 3.53-8.86Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.87l-3.89-3c-1.08.72-2.46 1.16-4.06 1.16-3.13 0-5.79-2.11-6.74-4.96H1.25v3.09A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.26 14.33a7.2 7.2 0 0 1 0-4.66V6.58H1.25a12 12 0 0 0 0 10.84l4.01-3.09Z" />
      <path fill="#EA4335" d="M12 4.71c1.77 0 3.35.61 4.6 1.8l3.45-3.45A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.25 6.58l4.01 3.09C6.21 6.82 8.87 4.71 12 4.71Z" />
    </svg>
  );
}

export function ReviewsGrid({ label, emptyMessage, items }: ReviewsGridProps) {
  return (
    <section className={styles.section} aria-label={label}>
      <div className={styles.grid}>
        {items.map((item) => (
          <article className={styles.card} key={item.id}>
            <header className={styles.identity}>
              <span className={styles.avatar} aria-hidden="true">{item.avatar}</span>
              <div className={styles.details}>
                <h2>{item.name}</h2>
                <p className={styles.subtitle}>{item.subtitle}</p>
              </div>
              <GoogleMark />
            </header>
            <div className={styles.stars} role={item.rating ? "img" : undefined} aria-label={item.rating ? `${item.rating} / 5` : undefined} aria-hidden={item.rating ? undefined : true}>
              {Array.from({ length: 5 }, (_, index) => <span key={index} className={item.rating && index >= item.rating ? styles.unfilled : undefined}>★</span>)}
            </div>
            <p className={styles.text}>{item.text}</p>
            <p className={styles.status}>{item.status}</p>
          </article>
        ))}
        {items.length === 0 && <p className={styles.empty}>{emptyMessage}</p>}
      </div>
    </section>
  );
}
