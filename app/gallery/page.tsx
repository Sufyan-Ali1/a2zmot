import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { GallerySection } from "@/components/GallerySection/GallerySection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { Footer } from "@/components/Footer/Footer";
import { galleryPageData } from "@/data/gallery";

export const metadata: Metadata = galleryPageData.metadata;

export default function GalleryPage() {
  return (
    <>
      <Navbar {...galleryPageData.navbar} />
      <main id="main-content">
        <Hero {...galleryPageData.hero} />
        <GallerySection {...galleryPageData.gallery} />
        <ServicesSection {...galleryPageData.services} />
        <Hero {...galleryPageData.bookingCta} />
      </main>
      <Footer {...galleryPageData.footer} />
    </>
  );
}
