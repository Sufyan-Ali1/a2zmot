"use client";

import { useId, useState, type FormEvent } from "react";
import { ContactIcon } from "./ContactIcon";
import type { ContactSectionProps } from "./ContactSection.types";
import styles from "./ContactSection.module.css";

export function ContactSection({ eyebrow, title, description, services, contact, form, className }: ContactSectionProps) {
  const id = useId();
  const [emailOpened, setEmailOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const body = [
      `Full name: ${value("fullName")}`,
      `Phone number: ${value("phone")}`,
      `Email address: ${value("email")}`,
      `Postal code: ${value("postcode").toUpperCase()}`,
      `Vehicle registration: ${value("registration").toUpperCase()}`,
      "", value("message"),
    ].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(value("subject"))}&body=${encodeURIComponent(body)}`;
    setEmailOpened(true);
  }

  return (
    <section className={[styles.section, className].filter(Boolean).join(" ")} aria-labelledby={`${id}-title`}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 id={`${id}-title`} className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
          <ul className={styles.services}>
            {services.map((service) => <li key={service.title}><ContactIcon name={service.icon} /><span><strong>{service.title}</strong> – {service.description}</span></li>)}
          </ul>
          <address className={styles.contactCard}>
            <a href={contact.phone.href}><ContactIcon name="phone" /><span className={styles.phone}>{contact.phone.label}</span></a>
            <a href={`mailto:${contact.email}`}><ContactIcon name="email" /><span>{contact.email}</span></a>
            <p><ContactIcon name="location" /><span>{contact.address}</span></p>
          </address>
        </div>
        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>{form.title}</h2>
          <p className={styles.formDescription} id={`${id}-required`}>{form.description}</p>
          <form onSubmit={handleSubmit} aria-describedby={`${id}-required`}>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor={`${id}-name`}>Full Name *</label>
                <input id={`${id}-name`} name="fullName" autoComplete="name" placeholder="Your full name" required maxLength={150} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-phone`}>Phone Number *</label>
                <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="Your telephone number" required maxLength={40} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-email`}>Email Address *</label>
                <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.co.uk" required maxLength={254} />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-postcode`}>Postal Code *</label>
                <input className={styles.vehicleInput} id={`${id}-postcode`} name="postcode" autoComplete="postal-code" placeholder="E.G. CM23 3LJ" required maxLength={12} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-registration`}>Vehicle Registration Number *</label>
                <input className={styles.vehicleInput} id={`${id}-registration`} name="registration" placeholder="E.G. AB12 CDE" required maxLength={15} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-subject`}>Subject *</label>
                <div className={styles.selectWrap}>
                  <select id={`${id}-subject`} name="subject" defaultValue="" required>
                    <option value="" disabled>Select a subject</option>
                    {form.subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
                  </select>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
              <div className={`${styles.field} ${styles.message}`}>
                <label htmlFor={`${id}-message`}>Your Message *</label>
                <textarea id={`${id}-message`} name="message" placeholder="Tell us about your vehicle or how our team can help..." required maxLength={5000} />
              </div>
            </div>
            <button className={styles.submit} type="submit"><ContactIcon name="send" />Send Enquiry</button>
            <p className={styles.privacy}>Your details will only be used to respond to your enquiry. Please refer to our <a href="/privacy-policy">Privacy Policy</a> for more information.</p>
            {emailOpened && <p className={styles.status} role="status">Your email app will open with your enquiry. Please send the email to complete it. If it doesn’t open, email <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
