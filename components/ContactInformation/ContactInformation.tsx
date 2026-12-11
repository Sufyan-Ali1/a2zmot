import { ContactIcon } from "@/components/ContactSection/ContactIcon";
import type { ContactInformationProps } from "./ContactInformation.types";
import styles from "./ContactInformation.module.css";

function ArrowIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export function ContactInformation({ eyebrow, title, description, cards }: ContactInformationProps) {
  return (
    <section className={styles.section} aria-label={title}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </div>
        <div className={styles.cards}>
          {cards.map((card) => (
            <article key={card.title} className={styles.card}>
              <span className={styles.icon}><ContactIcon name={card.icon} /></span>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              {"href" in card.action ? (
                <a className={styles.detail} href={card.action.href} target={card.action.external ? "_blank" : undefined} rel={card.action.external ? "noopener noreferrer" : undefined}>{card.detail}</a>
              ) : <p className={styles.detail}>{card.detail}</p>}
              <p className={styles.cardDescription}>{card.description}</p>
              {"hours" in card ? (
                <details className={styles.hours}>
                  <summary className={styles.action}>{card.action.label}<ArrowIcon /></summary>
                  <dl className={styles.hoursList}>{card.hours.map((row) => <div key={row.days}><dt>{row.days}</dt><dd>{row.time}</dd></div>)}</dl>
                </details>
              ) : (
                <a className={styles.action} href={card.action.href} target={card.action.external ? "_blank" : undefined} rel={card.action.external ? "noopener noreferrer" : undefined}>{card.action.label}<ArrowIcon /></a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
