export type FooterLink = { label: string; href: string };
export type FooterIconName = "facebook" | "instagram" | "globe" | "location" | "phone" | "email" | "clock";

export type FooterProps = {
  brand: {
    name: string;
    description: string;
    logo: { src: string; alt: string; width: number; height: number; href: string };
    socials: readonly { label: string; icon: FooterIconName; href?: string }[];
  };
  linkGroups: readonly { title: string; links: readonly FooterLink[] }[];
  contact: {
    title: string;
    address: readonly string[];
    phones: readonly FooterLink[];
    email: FooterLink;
    hours: readonly { days: string; time: string }[];
  };
  copyright: string;
  legalLinks: readonly FooterLink[];
  className?: string;
};
