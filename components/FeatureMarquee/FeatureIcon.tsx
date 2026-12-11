import type { FeatureMarqueeIcon } from "./FeatureMarquee.types";

export function FeatureIcon({ name }: { name: FeatureMarqueeIcon }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "inspection" && <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M6 8h3m-3 4h3m-3 4h3m3-4 2 2 4-4" /></>}
      {name === "technician" && <><circle cx="9" cy="9" r="3" /><path d="M6 8h6M7 5V4m4 1V4M2 20v-2c0-3 14-3 14 0v2H2Zm16-16v5m-2.5-2.5h5m-4 5 2 2m0-2-2 2" /><circle cx="18" cy="6.5" r="1.5" /></>}
      {name === "equipment" && <><path d="M5 20h12M8 20 4 8l3-1 5 13M4 8l-1-3 3-1 1 3m1 1 4-3 4 5 5-2m-9-3 4-2 2 2m-7 6 4 2" /><circle cx="9" cy="6" r="2" /></>}
      {name === "thumbs-up" && <><path d="M8 10 14 3c1-1 3 0 2.5 2L15 9h5a2 2 0 0 1 2 2l-2 9H8V10Z" /><path d="M3 9h5v11H3z" /></>}
    </svg>
  );
}
