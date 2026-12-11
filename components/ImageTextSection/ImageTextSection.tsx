import Image from "next/image";
import Link from "next/link";
import { HeroIcon } from "../Hero/HeroIcon";
import type { ImageTextSectionProps } from "./ImageTextSection.types";
import styles from "./ImageTextSection.module.css";

export function ImageTextSection({
  id,
  eyebrow,
  title,
  paragraphs,
  image,
  action,
  bullets,
  callout,
  imageBadge,
  variant = "default",
  accentSide = "right",
  imageSide = "left",
  background = "blue",
  showImageAccent = true,
  headingLevel: Heading = "h2",
  className,
}: ImageTextSectionProps) {
  return (
    <section id={id} className={[styles.section, styles[background], variant !== "default" && styles.mot, variant === "about" && styles.about, variant === "feature" && styles.feature, className].filter(Boolean).join(" ")}>
      <div className={`${styles.container} ${imageSide === "right" ? styles.imageRight : ""}`}>
        <div className={[styles.visual, showImageAccent && styles.withAccent, accentSide === "left" && styles.accentLeft].filter(Boolean).join(" ")}>
          {image ? <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1448px) calc((100vw - 112px) / 2), 668px"
            className={styles.image}
          /> : <div className={styles.placeholder} aria-hidden="true" />}
          {imageBadge && <div className={styles.imageBadge}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></svg>
            <div><strong>{imageBadge.title}</strong><span>{imageBadge.description}</span></div>
          </div>}
        </div>
        <div className={styles.content}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <Heading className={styles.title}>{title}</Heading>
          <div className={styles.description}>
            {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          {bullets && <ul className={styles.bullets}>{bullets.map((bullet) => <li key={bullet}><HeroIcon name="check" />{bullet}</li>)}</ul>}
          {callout && <p className={styles.callout}>{callout}</p>}
          {action && <Link href={action.href} className={styles.action}>{action.icon && <HeroIcon name={action.icon} />}{action.label}</Link>}
        </div>
      </div>
    </section>
  );
}
