import Image from "next/image";
import { AddressLink } from "@/components/AddressLink/AddressLink";
import Link from "next/link";
import { FooterIcon } from "./FooterIcon";
import type { FooterProps } from "./Footer.types";
import styles from "./Footer.module.css";

export function Footer({ brand, linkGroups, contact, copyright, legalLinks, className }: FooterProps) {
  return (
    <footer className={[styles.footer, className].filter(Boolean).join(" ")}>
      <div className={styles.container}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Link href={brand.logo.href} className={styles.logoLink}>
              <Image src={brand.logo.src} alt={brand.logo.alt} width={brand.logo.width} height={brand.logo.height} className={styles.logo} />
            </Link>
            <p className={styles.brandName}>{brand.name}</p>
            <p className={styles.description}>{brand.description}</p>
            {brand.socials.length > 0 && <ul className={styles.socials}>
              {brand.socials.map((social, index) => <li key={index}>
                {social.href ? <a href={social.href} className={styles.social} aria-label={social.label} target={/^https?:\/\//.test(social.href) ? "_blank" : undefined} rel={/^https?:\/\//.test(social.href) ? "noopener noreferrer" : undefined}><FooterIcon name={social.icon} /></a> : <span className={styles.social} role="img" aria-label={social.label}><FooterIcon name={social.icon} /></span>}
              </li>)}
            </ul>}
          </div>
          {linkGroups.map((group, index) => <nav key={index} aria-label={group.title}>
            <h2 className={styles.heading}>{group.title}</h2>
            <ul className={styles.links}>{group.links.map((link, linkIndex) => <li key={linkIndex}><Link href={link.href}>{link.label}</Link></li>)}</ul>
          </nav>)}
          <div>
            <h2 className={styles.heading}>{contact.title}</h2>
            <address className={styles.contact}>
              <div className={styles.contactRow}><FooterIcon name="location" /><AddressLink>{contact.address.map((line, index) => <span className={styles.addressLine} key={index}>{line}</span>)}</AddressLink></div>
              {contact.phones.length > 0 && <div className={styles.contactRow}><FooterIcon name="phone" /><ul className={styles.phones}>{contact.phones.map((phone, index) => <li key={index}><a href={phone.href}>{phone.label}</a></li>)}</ul></div>}
              <div className={styles.contactRow}><FooterIcon name="email" /><a className={styles.email} href={contact.email.href}>{contact.email.label}</a></div>
              {contact.hours.length > 0 && <div className={styles.contactRow}><FooterIcon name="clock" /><dl className={styles.hours}>{contact.hours.map((row, index) => <div key={index}><dt>{row.days}</dt><dd>{row.time}</dd></div>)}</dl></div>}
            </address>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>{copyright}</p>
          <ul className={styles.legal}>{legalLinks.map((link, index) => <li key={index}><Link href={link.href}>{link.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
