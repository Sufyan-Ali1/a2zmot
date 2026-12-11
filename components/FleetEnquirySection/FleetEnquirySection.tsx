"use client";

import Image from "next/image";
import { useId, useState, type FormEvent } from "react";
import styles from "./FleetEnquirySection.module.css";

const vehicleTypes = ["Cars", "Vans", "Commercial Vehicles", "Mixed Fleet"];
const services = ["MOT Testing", "Servicing", "Repairs", "Diagnostics", "Tyres & Wheel Balancing", "Other"];
const benefits = [
  "Discuss your fleet’s vehicle types.",
  "Explain your MOT and maintenance requirements.",
  "Ask our team about available services.",
];

export function FleetEnquirySection({ email }: { email: string }) {
  const id = useId();
  const [emailOpened, setEmailOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const selected = (name: string) => data.getAll(name).map(String).join(", ") || "Not specified";
    const body = [
      `Full name: ${value("fullName")}`,
      `Business name: ${value("businessName")}`,
      `Contact number: ${value("phone")}`,
      `Email address: ${value("email")}`,
      `Vehicle types: ${selected("vehicleTypes")}`,
      `Services required: ${selected("services")}`,
      "", "Message / Fleet Requirements:", value("message"),
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Fleet services enquiry — ${value("businessName")}`)}&body=${encodeURIComponent(body)}`;
    setEmailOpened(true);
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
          <form onSubmit={handleSubmit} aria-label="Fleet Services Enquiry">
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
                <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="Business or mobile number" required maxLength={40} pattern=".*\S.*" />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-email`}>Email Address <span>*</span></label>
                <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="name@company.co.uk" required maxLength={254} />
              </div>
            </div>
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
              <label htmlFor={`${id}-message`}>Message / Fleet Requirements</label>
              <textarea id={`${id}-message`} name="message" placeholder="Tell us about your vehicles and the support you are looking for..." maxLength={5000} />
            </div>
            <button type="submit" className={styles.submit}>Send Enquiry</button>
            <p className={styles.privacy}>The details you submit will be used solely to respond to your fleet enquiry.</p>
            {emailOpened && <p className={styles.status} role="status">Your email app will open with your fleet enquiry. Send the email to complete your enquiry. If it doesn’t open, email <a href={`mailto:${email}`}>{email}</a>.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
