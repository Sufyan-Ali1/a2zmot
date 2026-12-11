import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection/ContactSection";
import { ContactInformation } from "@/components/ContactInformation/ContactInformation";
import { GarageLocation } from "@/components/GarageLocation/GarageLocation";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { contactPageData } from "@/data/contact";

export const metadata: Metadata = contactPageData.metadata;

export default function ContactPage() {
  return (
    <>
      <Navbar {...contactPageData.navbar} />
      <main id="main-content">
        <ContactSection {...contactPageData.contact} />
        <ContactInformation {...contactPageData.information} />
        <GarageLocation {...contactPageData.location} />
      </main>
      <Footer {...contactPageData.footer} />
    </>
  );
}
