"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./MotDatePicker.module.css";

export function todayInLondon() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
}

function dateValue(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function MotDatePicker({ required }: { required: boolean }) {
  const id = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [value, setValue] = useState("");
  const [today, setToday] = useState("");
  const [month, setMonth] = useState<Date | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function refreshToday() {
    const date = todayInLondon();
    setToday(date);
    return date;
  }

  function toggleCalendar() {
    const current = refreshToday();
    const [year, monthNumber] = (value && value >= current ? value : current).split("-").map(Number);
    setMonth(new Date(year, monthNumber - 1, 1));
    setOpen(!open);
  }

  function selectDate(date: string) {
    setValue(date);
    setOpen(false);
    trigger.current?.focus();
  }

  const year = month?.getFullYear() ?? 0;
  const monthNumber = month?.getMonth() ?? 0;
  const firstWeekday = month ? (month.getDay() + 6) % 7 : 0;
  const days = month ? new Date(year, monthNumber + 1, 0).getDate() : 0;
  const monthTitle = month?.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <div ref={wrapper} className={styles.picker} onKeyDown={(event) => {
      if (event.key === "Escape" && open) { event.preventDefault(); event.stopPropagation(); setOpen(false); trigger.current?.focus(); }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <label htmlFor={id}>Desired Date {required && <span>*</span>}</label>
      <div className={styles.control}>
        <input id={id} className={styles.input} name="appointmentDate" type="date" value={value} min={today || undefined} required={required}
          onFocus={refreshToday} onChange={(event) => { setValue(event.target.value); setOpen(false); }} aria-describedby={`${id}-hint`} />
        <button ref={trigger} type="button" className={styles.trigger} onClick={toggleCalendar} aria-label="Choose desired date" aria-expanded={open} aria-controls={`${id}-calendar`}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 11h18m-11 4h.01M12 15h.01M16 15h.01" /></svg>
        </button>
      </div>
      <p id={`${id}-hint`} className={styles.hint}>Choose your desired date. Our team will confirm availability.</p>
      {open && month && <div id={`${id}-calendar`} className={styles.calendar} role="group" aria-label="Choose your desired date">
        <div className={styles.header}>
          <button type="button" className={styles.arrow} aria-label="Previous month" disabled={dateValue(year, monthNumber, 1).slice(0, 7) <= today.slice(0, 7)} onClick={() => setMonth(new Date(year, monthNumber - 1, 1))}>‹</button>
          <span aria-live="polite" className={styles.month}>{monthTitle}</span>
          <button type="button" className={styles.arrow} aria-label="Next month" onClick={() => setMonth(new Date(year, monthNumber + 1, 1))}>›</button>
        </div>
        <div className={styles.weekdays} aria-hidden="true">{["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => <span key={day}>{day}</span>)}</div>
        <div className={styles.days}>
          {Array.from({ length: firstWeekday }, (_, index) => <span key={`empty-${index}`} />)}
          {Array.from({ length: days }, (_, index) => {
            const day = index + 1;
            const date = dateValue(year, monthNumber, day);
            return <button key={date} type="button" className={`${styles.day} ${date === today ? styles.today : ""} ${date === value ? styles.selected : ""}`} disabled={date < today}
              aria-label={new Date(year, monthNumber, day).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              aria-pressed={date === value} aria-current={date === today ? "date" : undefined} onClick={() => selectDate(date)}>{day}</button>;
          })}
        </div>
        <div className={styles.footer}>
          <button type="button" onClick={() => selectDate(refreshToday())}>Today</button>
          <button type="button" onClick={() => selectDate("")}>Clear</button>
        </div>
      </div>}
    </div>
  );
}
