"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import shared from "../HomeSections/HomeSections.module.css";
import styles from "./GallerySection.module.css";

type GalleryItem = { title: string; image?: { src: string; alt: string } };
export interface GallerySectionProps {
  eyebrow: string;
  title: string;
  action?: { label: string; href: string };
  items: GalleryItem[];
}

function ZoomIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6M7 10h6m-3-3v6" /></svg>;
}

export function GallerySection({ eyebrow, title, action, items }: GallerySectionProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<GalleryItem>();

  return (
    <section className={`${shared.section} ${shared.white}`} aria-labelledby="gallery-heading">
      <div className={shared.container}>
        <header className={shared.header}>
          <div><p className={shared.eyebrow}>{eyebrow}</p><h2 id="gallery-heading" className={shared.title}>{title}</h2></div>
          {action && <Link href={action.href} className={shared.button}>{action.label}</Link>}
        </header>
        <div className={styles.grid}>
          {items.map((item) => {
            const content = <>{item.image && <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 50vw" />}<span className={styles.caption}><span>{item.title}</span><ZoomIcon /></span></>;
            return item.image ? (
              <button key={item.title} type="button" className={styles.tile} aria-label={`Enlarge ${item.title}`} onClick={() => { setSelected(item); dialog.current?.showModal(); }}>{content}</button>
            ) : (
              <div key={item.title} className={styles.tile}>{content}</div>
            );
          })}
        </div>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-label={selected?.title ?? "Gallery image"}>
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label="Close enlarged image">×</button>
        {selected?.image && <Image src={selected.image.src} alt={selected.image.alt} width={1600} height={1200} className={styles.enlarged} />}
        <p>{selected?.title}</p>
      </dialog>
    </section>
  );
}
