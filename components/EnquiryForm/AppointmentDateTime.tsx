"use client";

import { useId } from "react";
import { minimumAppointmentDateTime } from "@/lib/enquiries/appointment-date";
import styles from "./AppointmentDateTime.module.css";

export function AppointmentDateTime() {
  const id = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id}>Desired Date &amp; Time <span>*</span></label>
      <input id={id} type="datetime-local" name="appointmentDateTime" lang="en-GB" required step={60} aria-describedby={`${id}-hint`}
        onFocus={event => { event.currentTarget.min = minimumAppointmentDateTime(); }} />
      <p id={`${id}-hint`}>Choose a date and time in UK local time. Our team will confirm availability.</p>
    </div>
  );
}
