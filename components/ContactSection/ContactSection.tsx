"use client";

import { useId, type FormEvent } from "react";
import { useEnquirySubmission } from "@/components/EnquiryForm/useEnquirySubmission";
import { MathCaptcha } from "@/components/EnquiryForm/MathCaptcha";
import { Honeypot } from "@/components/EnquiryForm/Honeypot";
import { AppointmentDateTime } from "@/components/EnquiryForm/AppointmentDateTime";
import { AddressLink } from "@/components/AddressLink/AddressLink";
import { minimumAppointmentDateTime } from "@/lib/enquiries/appointment-date";
import { ContactIcon } from "./ContactIcon";
import type { ContactSectionProps } from "./ContactSection.types";
import styles from "./ContactSection.module.css";

export function ContactSection({ eyebrow, title, description, services, contact, form, className }: ContactSectionProps) {
  const id = useId();
  const enquiry = useEnquirySubmission("contact");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dateInput = event.currentTarget.elements.namedItem("appointmentDateTime") as HTMLInputElement;
    dateInput.min = minimumAppointmentDateTime();
    if (!event.currentTarget.reportValidity()) return;
    void enquiry.submit(event.currentTarget);
  }

  return (
    <section className={[styles.section, className].filter(Boolean).join(" ")} aria-labelledby={`${id}-title`}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <header className={styles.introHeader}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h1 id={`${id}-title`} className={styles.title}>{title}</h1>
          </header>
          <div className={styles.introDetails}>
            <p className={styles.description}>{description}</p>
            <ul className={styles.services}>
              {services.map((service) => <li key={service.title}><ContactIcon name={service.icon} /><span><strong>{service.title}</strong> – {service.description}</span></li>)}
            </ul>
            <address className={styles.contactCard}>
              <a href={contact.phone.href}><ContactIcon name="phone" /><span className={styles.phone}>{contact.phone.label}</span></a>
              <a href={`mailto:${contact.email}`}><ContactIcon name="email" /><span>{contact.email}</span></a>
              <AddressLink><ContactIcon name="location" /><span>{contact.address}</span></AddressLink>
            </address>
          </div>
        </div>
        <div id="contact-form" className={styles.formCard}>
          <h2 className={styles.formTitle}>{form.title}</h2>
          <p className={styles.formDescription} id={`${id}-required`}>{form.description}</p>
          <form onSubmit={handleSubmit} aria-describedby={`${id}-required`} aria-busy={enquiry.pending}>
            <Honeypot />
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor={`${id}-name`}>Full Name *</label>
                <input id={`${id}-name`} name="fullName" autoComplete="name" placeholder="Your full name" required maxLength={150} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-phone`}>Phone Number *</label>
                <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="e.g. 07700 900123" required maxLength={40} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-email`}>Email Address *</label>
                <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.co.uk" required maxLength={254} />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-postcode`}>Postal Code (optional)</label>
                <input className={styles.vehicleInput} id={`${id}-postcode`} name="postcode" autoComplete="postal-code" placeholder="E.G. CM23 3LJ" maxLength={12} />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-registration`}>Vehicle Registration Number *</label>
                <input className={styles.vehicleInput} id={`${id}-registration`} name="registration" placeholder="E.G. AB12 CDE" required maxLength={15} pattern=".*\S.*" />
              </div>
              <div className={`${styles.field} ${styles.message}`}>
                <AppointmentDateTime />
              </div>
              <div className={`${styles.field} ${styles.message}`}>
                <label htmlFor={`${id}-message`}>Your Message (optional)</label>
                <textarea id={`${id}-message`} name="message" placeholder="Tell us about your vehicle or how our team can help..." maxLength={5000} />
              </div>
            </div>
            <MathCaptcha key={enquiry.captchaKey} />
            <button className={styles.submit} type="submit" disabled={enquiry.pending}><ContactIcon name="send" />{enquiry.pending ? "Sending…" : "Send Enquiry"}</button>
            <p className={styles.privacy}>Your details will only be used to respond to your enquiry. Please refer to our <a href="/privacy-policy">Privacy Policy</a> for more information.</p>
            <p className={styles.status} role="status">{enquiry.status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
