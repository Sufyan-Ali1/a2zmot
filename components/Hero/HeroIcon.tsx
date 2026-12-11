import type { HeroIconName } from "./Hero.types";

export function HeroIcon({ name, className }: { name: HeroIconName; className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "message" && <><path d="M3 4h18v13H7l-4 4V4Z" /><path d="M7 8h10M7 12h10" /></>}
      {name === "car" && <><path d="m4 10 2-6h12l2 6v8H4v-8Zm0 0h16M7 14h.01M17 14h.01M6 18v3m12-3v3" /></>}
      {name === "calendar" && <><rect x="4" y="5" width="16" height="16" rx="1" /><path d="M8 3v4m8-4v4M4 10h16m-12 4h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" /></>}
      {name === "phone" && <path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z" />}
      {name === "check" && <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>}
      {name === "badge" && <><path d="m12 2 2.5 2.3 3.4-.4.5 3.4L21 9l-1.5 3 1.5 3-2.6 1.7-.5 3.4-3.4-.4L12 22l-2.5-2.3-3.4.4-.5-3.4L3 15l1.5-3L3 9l2.6-1.7.5-3.4 3.4.4L12 2Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>}
    </svg>
  );
}
