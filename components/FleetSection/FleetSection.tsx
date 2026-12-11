import Image from "next/image";
import Link from "next/link";
import { HeroIcon } from "../Hero/HeroIcon";
import shared from "../HomeSections/HomeSections.module.css";
import styles from "./FleetSection.module.css";

export interface FleetSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  action: { label: string; href: string };
  phone: { label: string; href: string };
}

export function FleetSection({ eyebrow, title, description, image, action, phone }: FleetSectionProps) {
  return (
    <section className={`${shared.section} ${shared.dark}`} aria-labelledby="fleet-heading">
      <div className={`${shared.container} ${shared.split}`}>
        <div>
          <p className={`${shared.eyebrow} ${styles.eyebrow}`}>{eyebrow}</p>
          <h2 id="fleet-heading" className={shared.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
          <div className={styles.actions}>
            <Link href={action.href} className={shared.button}>{action.label}</Link>
            <Link href={phone.href} className={`${shared.button} ${styles.secondary}`}><HeroIcon name="phone" />{phone.label}</Link>
          </div>
        </div>
        <div className={`${shared.visual} ${styles.visual}`}>
          {image && <Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 90vw, 45vw" />}
        </div>
      </div>
    </section>
  );
}
