export interface ServicesSectionProps {
  variant?: "default" | "inspection" | "catalog" | "vehicles" | "solutions" | "related";
  background?: "white" | "blue" | "muted";
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items: {
    title: string;
    description: string;
    image?: { src: string; alt: string };
    href?: string;
    icon?: "brakes" | "tyres" | "lights" | "suspension" | "seatbelt" | "exhaust" | "visibility" | "structure";
  }[];
  detailLabel?: string;
  note?: string;
  action?: { label: string; href: string; align?: "center" };
}
