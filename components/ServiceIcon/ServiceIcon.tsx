export type ServiceIconName = "noise" | "vibration" | "gauge" | "warning" | "direction" | "droplet" | "layers" | "disc" | "pressure" | "search" | "repair";

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "noise" && <><path d="m11 4-5 5H3v6h3l5 5V4Zm4 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /></>}
    {name === "vibration" && <><rect x="7" y="4" width="10" height="16" rx="1" /><path d="M4 8v8M1 10v4m19-6v8m3-6v4M10 7h4" /></>}
    {name === "gauge" && <><path d="M20 9a9 9 0 1 1-4-5M12 12l8-8M5 18h14" /><circle cx="12" cy="12" r="1" /></>}
    {name === "warning" && <><path d="m12 3 10 18H2L12 3Zm0 6v5m0 3h.01" /></>}
    {name === "direction" && <><path d="M3 15h14M7 11l-4 4 4 4M21 9H7m10-4 4 4-4 4" /></>}
    {name === "droplet" && <><path d="M12 2S5 9 5 14a7 7 0 0 0 14 0c0-5-7-12-7-12Z" /><path d="M8 14a4 4 0 0 0 4 4" /></>}
    {name === "layers" && <><path d="m12 3 9 6-9 6-9-6 9-6Zm-9 11 9 7 9-7" /></>}
    {name === "disc" && <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /></>}
    {name === "pressure" && <><path d="M4 10h16M4 14h16M12 2v5m-3-3 3 3 3-3M12 22v-5m-3 3 3-3 3 3" /></>}
    {name === "search" && <><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6" /></>}
    {name === "repair" && <><circle cx="12" cy="12" r="9" /><path d="m16 17-6-6a3 3 0 0 1-3-4l2 2 2-2-2-2a3 3 0 0 1 4 3l5 5" /></>}
  </svg>;
}
