import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { ImageTextSection } from "@/components/ImageTextSection/ImageTextSection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection/ProcessSection";
import { FleetEnquirySection } from "@/components/FleetEnquirySection/FleetEnquirySection";
import { WhyChooseSection } from "@/components/WhyChooseSection/WhyChooseSection";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import { Footer } from "@/components/Footer/Footer";
import { fleetSupportData } from "@/data/fleet-services";

export const metadata: Metadata = fleetSupportData.metadata;

export default function FleetServicesPage() {
  return (
    <>
      <Navbar {...fleetSupportData.navbar} />
      <main id="main-content">
        <Hero {...fleetSupportData.hero} />
        <ImageTextSection {...fleetSupportData.introduction} />
        <ServicesSection {...fleetSupportData.services} />
        <ServicesSection {...fleetSupportData.vehicles} />
        <ProcessSection {...fleetSupportData.process} />
        <WhyChooseSection {...fleetSupportData.whyChoose} />
        <FleetEnquirySection email={fleetSupportData.footer.contact.email.label} />
        <Hero {...fleetSupportData.cta} />
        <FaqSection {...fleetSupportData.faq} />
      </main>
      <Footer {...fleetSupportData.footer} />
    </>
  );
}
