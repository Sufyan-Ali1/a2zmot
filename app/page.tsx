import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { FeatureMarquee } from "@/components/FeatureMarquee/FeatureMarquee";
import { ImageTextSection } from "@/components/ImageTextSection/ImageTextSection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { Footer } from "@/components/Footer/Footer";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import { WhyChooseSection } from "@/components/WhyChooseSection/WhyChooseSection";
import { GallerySection } from "@/components/GallerySection/GallerySection";
import { FleetSection } from "@/components/FleetSection/FleetSection";
import { ReviewsSection } from "@/components/ReviewsSection/ReviewsSection";
import { ProcessSection } from "@/components/ProcessSection/ProcessSection";
import { homeData } from "@/data/home";

export default function Home() {
  return (
    <>
      <Navbar {...homeData.navbar} />
      <main id="main-content">
        <Hero {...homeData.hero} />
        <FeatureMarquee {...homeData.featureMarquee} />
        <ImageTextSection {...homeData.about} />
        <ServicesSection {...homeData.services} />
        <Hero {...homeData.bookingCta} />
        <WhyChooseSection {...homeData.whyChoose} />
        <GallerySection {...homeData.gallery} />
        <FleetSection {...homeData.fleet} />
        <ReviewsSection {...homeData.reviews} />
        <ProcessSection {...homeData.process} />
        <Hero {...homeData.closingCta} />
        <FaqSection {...homeData.faq} />
      </main>
      <Footer {...homeData.footer} />
    </>
  );
}
