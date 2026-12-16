import { ContactIcon } from "@/components/ContactSection/ContactIcon";
import { AddressLink } from "@/components/AddressLink/AddressLink";
import { PhoneText } from "@/components/PhoneText/PhoneText";
import type { GarageLocationProps } from "./GarageLocation.types";
import styles from "./GarageLocation.module.css";

export function GarageLocation({ eyebrow, title, description, businessName, address, locationDetails, directionsLabel, mapsLabel, mapTitle, variant = "default", contact }: GarageLocationProps) {
  const destination = encodeURIComponent(address);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${destination}`;
  const mapCard = (
    <div className={styles.mapCard}>
      <iframe className={styles.map} title={mapTitle} src={`https://maps.google.com/maps?q=${destination}&z=15&output=embed`} width="790" height="360" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <div className={styles.mapCaption}>
        <p><AddressLink>{address}</AddressLink></p>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer">{mapsLabel}</a>
      </div>
    </div>
  );

  if (variant === "contact" && contact) {
    return (
      <section className={`${styles.section} ${styles.contactSection}`} aria-label={title}>
        <div className={`${styles.container} ${styles.contactLayout}`}>
          <div>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 className={styles.title}>{title}</h2>
            <dl className={styles.contactCards}>
              <div><dt><span className={styles.icon}><ContactIcon name="location" /></span>Address</dt><dd><AddressLink>{address}</AddressLink></dd></div>
              <div><dt><span className={styles.icon}><ContactIcon name="phone" /></span>Telephone</dt><dd><a href={contact.phone.href}>{contact.phone.label}</a></dd></div>
              <div><dt><span className={styles.icon}><ContactIcon name="email" /></span>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
              <div><dt><span className={styles.icon}><ContactIcon name="clock" /></span>Opening Hours</dt><dd className={styles.hours}><PhoneText text={contact.openingHoursText} /></dd></div>
            </dl>
            <div className={styles.contactActions}>
              <a className={styles.directions} href={directionsUrl} target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 9 9-9 9-9-9 9-9Z M8 15v-4h8m-3-3 3 3-3 3" /></svg>{directionsLabel}
              </a>
              <a href={contact.phone.href} className={`${styles.directions} ${styles.call}`}><ContactIcon name="phone" />{contact.callLabel}</a>
            </div>
          </div>
          {mapCard}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} aria-label={title}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </div>
        <div className={styles.content}>
          <div className={styles.addressCard}>
            <div className={styles.cardHeading}>
              <span className={styles.icon}><ContactIcon name="location" /></span>
              <h3>{businessName}</h3>
            </div>
            <dl className={styles.details}>
              <div><dt>Address</dt><dd className={styles.address}><AddressLink>{address}</AddressLink></dd></div>
              {locationDetails.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}
            </dl>
            <a className={styles.directions} href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 9 9-9 9-9-9 9-9Z M8 15v-4h8m-3-3 3 3-3 3" /></svg>
              {directionsLabel}
            </a>
          </div>
          {mapCard}
        </div>
      </div>
    </section>
  );
}
