import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { ImageTextSection } from "@/components/ImageTextSection/ImageTextSection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection/WhyChooseSection";
import { ReviewsSection } from "@/components/ReviewsSection/ReviewsSection";
import { GarageLocation } from "@/components/GarageLocation/GarageLocation";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import { Footer } from "@/components/Footer/Footer";
import { motTestData } from "@/data/mot-test-center";

export const metadata: Metadata = motTestData.metadata;

export default function MotTestCenterPage() {
  return (
    <>
      <Navbar {...motTestData.navbar} />
      <main id="main-content">
        <Hero {...motTestData.hero} />
        <ImageTextSection {...motTestData.introduction} />
        <ServicesSection {...motTestData.inspection} />
        <ImageTextSection {...motTestData.advisories} />
        <WhyChooseSection {...motTestData.specialists} />
        <ServicesSection {...motTestData.vehicleTypes} />
        <ReviewsSection {...motTestData.reviews} />
        <Hero {...motTestData.bookingCta} />
        <GarageLocation {...motTestData.location} />
        <Hero {...motTestData.closingCta} />
        <FaqSection {...motTestData.faq} />
      </main>
      <Footer {...motTestData.footer} />
    </>
  );
}
