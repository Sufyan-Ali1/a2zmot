import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { ImageTextSection } from "@/components/ImageTextSection/ImageTextSection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection/ProcessSection";
import { WhyChooseSection } from "@/components/WhyChooseSection/WhyChooseSection";
import { ReviewsSection } from "@/components/ReviewsSection/ReviewsSection";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import { Footer } from "@/components/Footer/Footer";
import { servicesData } from "@/data/services";

export const metadata: Metadata = servicesData.metadata;

export default function ServicesPage() {
  return (
    <>
      <Navbar {...servicesData.navbar} />
      <main id="main-content">
        <Hero {...servicesData.hero} />
        <ImageTextSection {...servicesData.introduction} />
        <ServicesSection {...servicesData.services} />
        <Hero {...servicesData.motCta} background={{ src: "/images/workshop/tyres-and-tool-cabinets.webp", alt: "Tyres, wheels and tool cabinets in a workshop", position: "center" }} />
        <ProcessSection {...servicesData.process} />
        <WhyChooseSection {...servicesData.whyChoose} />
        <Hero {...servicesData.motCta} />
        <ReviewsSection {...servicesData.reviews} />
        <Hero {...servicesData.closingCta} />
        <FaqSection {...servicesData.faq} />
      </main>
      <Footer {...servicesData.footer} />
    </>
  );
}
