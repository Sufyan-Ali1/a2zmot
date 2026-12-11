import type { ContactIconName } from "./ContactSection.types";

const paths: Record<ContactIconName, string> = {
  inspection: "M3 3h18v18H3z M7 8h4 M7 13h2 M7 17h4 M13 12l2 2 4-5",
  service: "M3 3h18 M5 3v18 M19 3v18 M3 21h18 M8 9h8v6H8z M10 7v2 M14 7v2 M10 15v2 M14 15v2",
  repair: "M14 6a5 5 0 0 0-6-3l3 3-3 3-3-3a5 5 0 0 0 6 6l8 8 3-3-8-8a5 5 0 0 0 0-3Z",
  message: "M3 3h18v15H7l-4 4V3Z M7 7h10 M7 11h10 M7 15h6",
  phone: "M21 16.5v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3l1.5 5-2 1.5a16 16 0 0 0 7 7l1.5-2 5 2Z",
  email: "M2 4h20v16H2z M2 5l10 8L22 5",
  location: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  send: "m3 4 18 8-18 8V4Z M3 12h18",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M12 6v6l5 3",
};

export function ContactIcon({ name }: { name: ContactIconName }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
