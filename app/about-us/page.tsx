import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { ImageTextSection } from "@/components/ImageTextSection/ImageTextSection";
import { WhyChooseSection } from "@/components/WhyChooseSection/WhyChooseSection";
import { ValuesSection } from "@/components/ValuesSection/ValuesSection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { GallerySection } from "@/components/GallerySection/GallerySection";
import { ProcessSection } from "@/components/ProcessSection/ProcessSection";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import { ReviewsSection } from "@/components/ReviewsSection/ReviewsSection";
import { Footer } from "@/components/Footer/Footer";
import { aboutData } from "@/data/about";

export const metadata: Metadata = aboutData.metadata;

export default function AboutPage() {
  return (
    <>
      <Navbar {...aboutData.navbar} />
      <main id="main-content">
        <Hero {...aboutData.hero} />
        <ImageTextSection {...aboutData.introduction} />
        <ValuesSection {...aboutData.purpose} />
        <ValuesSection {...aboutData.values} />
        <ServicesSection {...aboutData.services} />
        <GallerySection {...aboutData.gallery} />
        <ProcessSection {...aboutData.process} />
        <WhyChooseSection {...aboutData.whyChoose} />
        <Hero {...aboutData.bookingCta} />
        <ReviewsSection {...aboutData.reviews} />
        <FaqSection {...aboutData.faq} />
      </main>
      <Footer {...aboutData.footer} />
    </>
  );
}
