"use client";

import { useState, type CSSProperties } from "react";
import { FeatureIcon } from "./FeatureIcon";
import type { FeatureMarqueeProps } from "./FeatureMarquee.types";
import styles from "./FeatureMarquee.module.css";

export function FeatureMarquee({ items, label, controls, duration = 35, className }: FeatureMarqueeProps) {
  const [paused, setPaused] = useState(false);
  if (items.length === 0) return null;

  return (
    <section
      className={[styles.marquee, className].filter(Boolean).join(" ")}
      aria-label={label}
      data-paused={paused}
      style={{ "--marquee-duration": `${Math.max(1, duration)}s` } as CSSProperties}
    >
      <button type="button" className={styles.pause} onClick={() => setPaused((value) => !value)}>
        {paused ? controls.resume : controls.pause}
      </button>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className={styles.group} aria-hidden={duplicate || undefined}>
              {items.map((item, index) => (
                <li className={styles.item} key={index}>
                  <span className={styles.icon}><FeatureIcon name={item.icon} /></span>
                  <div className={styles.copy}>
                    <p className={styles.title}>{item.title}</p>
                    <p className={styles.description}>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
