import Image from "next/image";
import { useId } from "react";
import { ServiceIcon, type ServiceIconName } from "../ServiceIcon/ServiceIcon";
import shared from "../HomeSections/HomeSections.module.css";
import styles from "./WhyChooseSection.module.css";

export interface WhyChooseSectionProps {
  eyebrow: string;
  title: string;
  description?: string;
  image?: { src: string; alt: string };
  variant?: "default" | "dark" | "compact" | "components" | "stacked" | "fleet";
  items: { title: string; description: string; icon: "shield" | "team" | "equipment" | "support" | "location" | "car" | "diagnostics" | "message" | "truck" | ServiceIconName }[];
}

function CareIcon({ name }: { name: WhyChooseSectionProps["items"][number]["icon"] }) {
  if (["noise", "vibration", "gauge", "warning", "direction", "droplet", "layers", "disc", "pressure", "search", "repair"].includes(name)) return <ServiceIcon name={name as ServiceIconName} />;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "shield" && <><path d="m12 3 7 3v6c0 4-4 7-7 9-3-2-7-5-7-9V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>}
      {name === "team" && <><circle cx="12" cy="8" r="3" /><circle cx="4" cy="10" r="2" /><circle cx="20" cy="10" r="2" /><path d="M7 20v-2c0-4 10-4 10 0v2H7ZM2 19H1v-2c0-2 2-3 4-3m14 0c2 0 4 1 4 3v2h-1" /></>}
      {name === "equipment" && <><circle cx="12" cy="12" r="9" /><path d="m15 16-5-5a3 3 0 0 1-3-4l2 2 2-2-2-2a3 3 0 0 1 4 3l5 5" /></>}
      {name === "support" && <><path d="M4 14v-3a8 8 0 0 1 16 0v7a2 2 0 0 1-2 2h-5M4 11H3v6h3v-6H4Zm16 0h1v6h-3v-6h2Z" /><path d="M8 11a4 4 0 0 1 8 0" /></>}
      {name === "location" && <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>}
      {name === "car" && <><path d="m5 10 2-6h10l2 6v8H5v-8Zm0 0h14M8 14h1m6 0h1M7 18v3m10-3v3" /></>}
      {name === "diagnostics" && <><rect x="6" y="6" width="12" height="12" rx="1" /><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" /><rect x="10" y="10" width="4" height="4" /></>}
      {name === "message" && <><path d="M3 4h18v13H8l-5 4V4Z" /><path d="M7 8h10M7 12h7" /></>}
      {name === "truck" && <><path d="M2 6h12v12H2V6Zm12 4h5l3 4v4h-8" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>}
    </svg>
  );
}

export function WhyChooseSection({ eyebrow, title, description, image, items, variant = "default" }: WhyChooseSectionProps) {
  const headingId = useId();
  const variantClass = variant === "dark" ? `${shared.dark} ${styles.dark}`
    : variant === "compact" || variant === "stacked" ? `${shared.white} ${styles.compact} ${variant === "stacked" ? styles.stacked : ""}`
    : variant === "components" ? `${shared.white} ${styles.components}`
    : variant === "fleet" ? `${shared.white} ${styles.fleet}` : shared.blue;
  return (
    <section className={`${shared.section} ${variantClass}`} aria-labelledby={headingId}>
      <div className={`${shared.container} ${shared.split}`}>
        <div className={shared.visual}>
          {image && <Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 90vw, 45vw" />}
        </div>
        <div>
          <p className={shared.eyebrow}>{eyebrow}</p>
          <h2 id={headingId} className={shared.title}>{title}</h2>
          {description && <p className={styles.description}>{description}</p>}
          <div className={styles.grid}>
            {items.map((item) => (
              <article key={item.title} className={styles.card}>
                <span className={styles.icon}><CareIcon name={item.icon} /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
