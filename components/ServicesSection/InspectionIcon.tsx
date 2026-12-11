import type { ServicesSectionProps } from "./ServicesSection.types";

export function InspectionIcon({ name }: { name: NonNullable<ServicesSectionProps["items"][number]["icon"]> }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "brakes" && <><circle cx="11" cy="12" r="8" /><circle cx="11" cy="12" r="3" /><path d="M21 7v10M7 6h.01M7 18h.01" /></>}
    {name === "tyres" && <><rect x="3" y="3" width="7" height="18" rx="2" /><path d="m3 6 3 2-3 2m7 2-3 2 3 2M6 18l-3 2m15-9v8h-3v-8" /><circle cx="17" cy="7" r="4" /></>}
    {name === "lights" && <><path d="M8 9h8l-2 5v6h-4v-6L8 9Zm4-7v2M4 5l2 2m14-2-2 2" /></>}
    {name === "suspension" && <><path d="M5 2v5m0 10v5M12 2v5m0 10v5M19 2v5m0 10v5" /><path d="M3 7h4v10H3V7Zm7 0h4v10h-4V7Zm7 0h4v10h-4V7ZM3 12h4m3 0h4m3 0h4" /></>}
    {name === "seatbelt" && <><circle cx="9" cy="4" r="2" /><path d="M7 9v9h10v4M11 9v5h5v4M5 7v13h7M7 10l8 7" /></>}
    {name === "exhaust" && <><path d="M3 8h12c5 0 5-6 1-6m-13 10h16c4 0 4 6 0 6M3 16h8c4 0 4 6 0 6" /></>}
    {name === "visibility" && <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>}
    {name === "structure" && <><path d="m4 10 2-6h12l2 6v8H4v-8Zm0 0h16M7 14h.01M17 14h.01M6 18v3m12-3v3M8 7h8" /></>}
  </svg>;
}
