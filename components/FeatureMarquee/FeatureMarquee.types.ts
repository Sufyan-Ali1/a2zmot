export type FeatureMarqueeIcon = "inspection" | "technician" | "equipment" | "thumbs-up";

export type FeatureMarqueeItem = {
  title: string;
  description: string;
  icon: FeatureMarqueeIcon;
};

export type FeatureMarqueeProps = {
  items: readonly FeatureMarqueeItem[];
  label: string;
  controls: { pause: string; resume: string };
  duration?: number;
  className?: string;
};
