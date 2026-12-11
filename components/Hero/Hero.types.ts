export type HeroIconName = "calendar" | "phone" | "badge" | "check" | "message" | "car";

export type HeroAction = {
  label: string;
  href?: string;
  icon?: HeroIconName;
  variant: "primary" | "secondary";
};

export type HeroProps = {
  variant?: "default" | "centered" | "banner";
  eyebrow?: string;
  title: string | readonly string[];
  description: string;
  background?: { src: string; alt: string; position?: string };
  actions?: readonly HeroAction[];
  features?: readonly string[];
  headingLevel?: "h1" | "h2";
  preloadImage?: boolean;
  className?: string;
};
