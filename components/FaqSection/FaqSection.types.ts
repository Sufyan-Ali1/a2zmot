export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FaqSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  items: readonly FaqItem[];
  defaultOpenId?: string;
  className?: string;
};
