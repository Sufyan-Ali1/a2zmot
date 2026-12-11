export type ImageTextSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  paragraphs: readonly string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  action?: { label: string; href: string; icon?: "calendar" };
  bullets?: readonly string[];
  callout?: string;
  imageBadge?: { title: string; description: string };
  variant?: "default" | "mot" | "about" | "feature";
  accentSide?: "left" | "right";
  imageSide?: "left" | "right";
  background?: "blue" | "white";
  showImageAccent?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
};
