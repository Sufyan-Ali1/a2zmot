"use client";

import Image from "next/image";
import { useId, type FormEvent } from "react";
import { useEnquirySubmission } from "@/components/EnquiryForm/useEnquirySubmission";
import { MathCaptcha } from "@/components/EnquiryForm/MathCaptcha";
import { Honeypot } from "@/components/EnquiryForm/Honeypot";
import { AppointmentDateTime } from "@/components/EnquiryForm/AppointmentDateTime";
import { vehicleTypes, fleetServices as services } from "@/lib/enquiries/validation";
import { minimumAppointmentDateTime } from "@/lib/enquiries/appointment-date";
import { FLEET_MESSAGE_MAX_LENGTH } from "@/lib/enquiries/payload";
import styles from "./FleetEnquirySection.module.css";

const benefits = [
  "Discuss your fleet’s vehicle types.",
  "Explain your MOT and maintenance requirements.",
  "Ask our team about available services.",
];

export function FleetEnquirySection({ email }: { email: string }) {
  const id = useId();
  const enquiry = useEnquirySubmission("fleet");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dateInput = event.currentTarget.elements.namedItem("appointmentDateTime") as HTMLInputElement;
    dateInput.min = minimumAppointmentDateTime();
    if (!event.currentTarget.reportValidity()) return;
    void enquiry.submit(event.currentTarget);
  }

  return (
    <section id="fleet-enquiry" className={styles.section} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Let’s Discuss Your Fleet</p>
          <h2 id={`${id}-heading`} className={styles.title}>Tell Us About Your<br />Business Vehicles</h2>
          <p className={styles.description}>Whether you manage a small number of company vehicles or a larger commercial fleet, contact A2Z MOT Testing to discuss your requirements.</p>
          <ul className={styles.benefits}>
            {benefits.map((benefit) => <li key={benefit}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></svg>
              {benefit}
            </li>)}
          </ul>
          <Image src="/images/gallery/blue-mustang-inspection-ramp.jpg" alt="Blue Ford Mustang on an inspection ramp in the workshop" width={1200} height={900} sizes="(max-width: 900px) 90vw, 40vw" className={styles.image} />
        </div>
        <div className={styles.formCard}>
          <h3 className={styles.formTitle}>Fleet Services Enquiry</h3>
          <p className={styles.formDescription}>Complete the form below to share your fleet details with our Bishop’s Stortford garage team.</p>
          <form onSubmit={handleSubmit} aria-label="Fleet Services Enquiry" aria-busy={enquiry.pending}>
            <Honeypot />
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor={`${id}-name`}>Full Name <span>*</span></label>
                <input id={`${id}-name`} name="fullName" autoComplete="name" placeholder="Your full name" required maxLength={150} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-business`}>Business Name <span>*</span></label>
                <input id={`${id}-business`} name="businessName" autoComplete="organization" placeholder="Your company name" required maxLength={200} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-phone`}>Contact Number <span>*</span></label>
                <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="e.g. 07700 900123" required maxLength={40} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-email`}>Email Address <span>*</span></label>
                <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="name@company.co.uk" required maxLength={254} />
              </div>
            </div>
            <div className={styles.field} style={{ marginTop: 20 }}><AppointmentDateTime /></div>
            <fieldset className={styles.options}>
              <legend>Vehicle Types</legend>
              <div className={styles.vehicleOptions}>
                {vehicleTypes.map((type) => <label key={type} className={styles.option}><input type="checkbox" name="vehicleTypes" value={type} /><span>{type}</span></label>)}
              </div>
            </fieldset>
            <fieldset className={styles.options}>
              <legend>Services Required</legend>
              <div className={styles.serviceOptions}>
                {services.map((service) => <label key={service} className={styles.option}><input type="checkbox" name="services" value={service} /><span>{service}</span></label>)}
              </div>
            </fieldset>
            <div className={`${styles.field} ${styles.message}`}>
              <label htmlFor={`${id}-message`}>Message / Fleet Requirements (optional)</label>
              <textarea id={`${id}-message`} name="message" placeholder="Tell us about your vehicles and the support you are looking for..." maxLength={FLEET_MESSAGE_MAX_LENGTH} />
            </div>
            <MathCaptcha key={enquiry.captchaKey} />
            <button type="submit" className={styles.submit} disabled={enquiry.pending}>{enquiry.pending ? "Sending…" : "Send Enquiry"}</button>
            <p className={styles.privacy}>The details you submit will be used solely to respond to your fleet enquiry. You can also email <a href={`mailto:${email}`}>{email}</a>.</p>
            <p className={styles.status} role="status">{enquiry.status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
