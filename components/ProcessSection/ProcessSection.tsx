import { HeroIcon } from "../Hero/HeroIcon";
import { ServiceIcon } from "../ServiceIcon/ServiceIcon";
import shared from "../HomeSections/HomeSections.module.css";
import styles from "./ProcessSection.module.css";

export interface ProcessSectionProps {
  animated?: boolean;
  emphasis?: "first" | "all";
  background?: "white" | "muted";
  description?: string;
  variant?: "default" | "cards";
  eyebrow: string;
  title: string;
  steps: {
    title: string;
    description: string;
    icon: "phone" | "calendar" | "inspection" | "clipboard" | "car" | "message" | "search" | "repair";
  }[];
}

function ProcessIcon({ name }: { name: ProcessSectionProps["steps"][number]["icon"] }) {
  if (name === "search" || name === "repair") return <ServiceIcon name={name} />;
  if (name === "phone" || name === "calendar" || name === "car" || name === "message") return <HeroIcon name={name} />;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "inspection" ? <><path d="M5 17V9l2-6h10l2 6v8H5Zm0-8h14M8 13h.01M16 13h.01M8 17v2m8-2v2M4 21h16M12 21v3" /></> : <><path d="M8 4H4v17h16V4h-4M9 3h6v4H9V3Z" /><path d="m7 13 3 3 7-7" /></>}
    </svg>
  );
}

export function ProcessSection({ eyebrow, title, description, variant = "default", steps, emphasis = "first", background = "white", animated = true }: ProcessSectionProps) {
  return (
    <section className={`${shared.section} ${background === "muted" ? styles.muted : shared.white} ${variant === "cards" ? styles.cards : ""}`} aria-labelledby="process-heading">
      <div className={shared.container}>
        <header className={styles.header}>
          <p className={shared.eyebrow}>{eyebrow}</p>
          <h2 id="process-heading" className={shared.title}>{title}</h2>
          {description && <p className={styles.introduction}>{description}</p>}
        </header>
        <ol className={`${styles.steps} ${!animated && emphasis === "all" ? styles.highlightAll : ""} ${animated ? styles.animated : ""}`}>
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <div className={styles.marker}>
                <span className={`${styles.number} ${index === 0 || (!animated && emphasis === "all") ? styles.first : ""}`} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.icon}><ProcessIcon name={step.icon} /></span>
              </div>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
