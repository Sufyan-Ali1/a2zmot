import type { Metadata } from "next";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { FooterProps } from "@/components/Footer/Footer.types";
import type { HeroProps } from "@/components/Hero/Hero.types";
import type { ImageTextSectionProps } from "@/components/ImageTextSection/ImageTextSection.types";
import type { ServicesSectionProps } from "@/components/ServicesSection/ServicesSection.types";
import type { ValuesSectionProps } from "@/components/ValuesSection/ValuesSection";
import type { WhyChooseSectionProps } from "@/components/WhyChooseSection/WhyChooseSection";
import type { ProcessSectionProps } from "@/components/ProcessSection/ProcessSection";
import type { FaqSectionProps } from "@/components/FaqSection/FaqSection.types";

export type ServiceDetailData = {
  navbar: NavbarProps;
  footer: FooterProps;
  slug: string;
  metadata: Metadata;
  hero: HeroProps;
  introduction: ImageTextSectionProps;
  solutions: ServicesSectionProps;
  warnings: ValuesSectionProps;
  components: WhyChooseSectionProps;
  process: ProcessSectionProps;
  whyChoose: WhyChooseSectionProps;
  roadworthiness: ImageTextSectionProps;
  bookingCta: HeroProps;
  relatedServices: ServicesSectionProps;
  closingCta: HeroProps;
  faq: FaqSectionProps;
};
