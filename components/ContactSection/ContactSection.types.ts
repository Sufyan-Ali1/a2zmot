export type ContactIconName = "inspection" | "service" | "repair" | "message" | "phone" | "email" | "location" | "send" | "clock";

export type ContactSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  services: readonly { title: string; description: string; icon: ContactIconName }[];
  contact: { phone: { label: string; href: string }; email: string; address: string };
  form: { title: string; description: string; subjects: readonly string[] };
  className?: string;
};
