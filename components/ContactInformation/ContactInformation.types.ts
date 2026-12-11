export type ContactInformationCard = {
  title: string;
  icon: "phone" | "email" | "location" | "clock";
  detail: string;
  description: string;
  action: { label: string; href: string; external?: boolean };
} | {
  title: string;
  icon: "clock";
  detail: string;
  description: string;
  action: { label: string };
  hours: readonly { days: string; time: string }[];
};

export type ContactInformationProps = {
  eyebrow: string;
  title: string;
  description: string;
  cards: readonly ContactInformationCard[];
};
