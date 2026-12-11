import { useId } from "react";
import { ServiceIcon, type ServiceIconName } from "../ServiceIcon/ServiceIcon";
import styles from "./ValuesSection.module.css";

export interface ValuesSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  background?: "white" | "blue";
  columns?: 3 | 4;
  note?: string;
  variant?: "default" | "warnings";
  notice?: { label: string; text: string };
  items: { title: string; description: string; icon: "shield" | "handshake" | "growth" | "eye" | "team" | "customer" | "checklist" | ServiceIconName }[];
}

function ValueIcon({ name }: { name: ValuesSectionProps["items"][number]["icon"] }) {
  if (["noise", "vibration", "gauge", "warning", "direction", "droplet", "layers", "disc", "pressure", "search", "repair"].includes(name)) return <ServiceIcon name={name as ServiceIconName} />;
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "shield" && <><path d="m12 3 7 3v6c0 4-4 7-7 9-3-2-7-5-7-9V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>}
    {name === "handshake" && <><path d="m3 8 4-4 4 2 3-2 7 7-5 8-4 2-9-9V8Z" /><path d="m7 12 5-5 4 4-2 2-3-2m-3 5 3-3m0 6 3-3" /></>}
    {name === "growth" && <><path d="m3 18 6-6 4 4 8-10m-6 0h6v6" /></>}
    {name === "eye" && <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>}
    {name === "team" && <><circle cx="10" cy="7" r="3" /><path d="M3 21v-3c0-5 14-5 14 0v3H3Zm14-17 1 2 3 1-2 2v3l-2-1-2 1" /></>}
    {name === "customer" && <><circle cx="9" cy="7" r="3" /><path d="M10 20H3v-3c0-3 5-4 8-3" /><circle cx="16" cy="16" r="4" /><path d="m19 19 3 3" /></>}
    {name === "checklist" && <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M7 7h3m-3 5h3m-3 5h3m3-6 2 2 3-4" /></>}
  </svg>;
}

export function ValuesSection({ eyebrow, title, description, background = "white", columns = 4, note, items, variant = "default", notice }: ValuesSectionProps) {
  const headingId = useId();
  return (
    <section className={`${styles.section} ${background === "blue" ? styles.blue : ""} ${variant === "warnings" ? styles.warnings : ""}`} aria-labelledby={headingId}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id={headingId} className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </header>
        <div className={`${styles.grid} ${columns === 3 ? styles.three : ""}`}>
          {items.map((item, index) => <article key={item.title} className={styles.card}>
            <div className={styles.marker}><span className={styles.icon}><ValueIcon name={item.icon} /></span><span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>)}
        </div>
        {note && <p className={styles.note}>{note}</p>}
        {notice && <aside className={styles.notice}><span className={styles.noticeIcon} aria-hidden="true">!</span><p><strong>{notice.label}</strong> {notice.text}</p></aside>}
      </div>
    </section>
  );
}
