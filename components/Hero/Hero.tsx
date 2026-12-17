import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { HeroIcon } from "./HeroIcon";
import type { HeroProps } from "./Hero.types";
import styles from "./Hero.module.css";

export function Hero({ variant = "default", eyebrow, title, description, background, actions = [], features = [], headingLevel: Heading = "h1", preloadImage = false, className }: HeroProps) {
  const titleLines = typeof title === "string" ? [title] : title;

  return (
    <section className={[styles.hero, variant !== "default" && styles[variant], className].filter(Boolean).join(" ")}>
      {background && <Image src={background.src} alt={background.alt} fill sizes="100vw" preload={preloadImage} className={styles.background} style={{ objectPosition: background.position ?? "center" }} />}
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.content}>
          {eyebrow && <p className={styles.eyebrow}>{variant !== "banner" && <HeroIcon name="badge" />}{eyebrow}</p>}
          <Heading className={styles.title}>
            {titleLines.map((line, index) => <Fragment key={index}>{index > 0 && <><br />{" "}</>}{line}</Fragment>)}
          </Heading>
          <p className={styles.description}>{description}</p>
          {actions.length > 0 && (
            <div className={styles.actions}>
              {actions.map((action, index) => {
                const content = <>{action.icon && <HeroIcon name={action.icon} />}{action.label}</>;
                const actionClass = `${styles.action} ${styles[action.variant]}`;
                return action.href.startsWith("tel:") ? (
                  <a key={index} href={action.href} className={actionClass}>{content}</a>
                ) : (
                  <Link key={index} href={action.href} className={actionClass}>{content}</Link>
                );
              })}
            </div>
          )}
          {features.length > 0 && (
            <ul className={styles.features}>
              {features.map((feature, index) => <li key={index}><HeroIcon name="check" />{feature}</li>)}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
