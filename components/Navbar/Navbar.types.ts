export type NavigationLink = { label: string; href: string };

export type NavbarProps = {
  logo: { src: string; alt: string; href: string; width: number; height: number };
  links: readonly NavigationLink[];
  contact?: NavigationLink;
  activeHref?: string;
  navigationLabel: string;
  menuLabels: { open: string; close: string };
  className?: string;
};
