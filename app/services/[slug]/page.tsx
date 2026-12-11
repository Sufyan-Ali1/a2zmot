import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { ImageTextSection } from "@/components/ImageTextSection/ImageTextSection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { ValuesSection } from "@/components/ValuesSection/ValuesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection/WhyChooseSection";
import { ProcessSection } from "@/components/ProcessSection/ProcessSection";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import { Footer } from "@/components/Footer/Footer";
import { getServiceDetails, serviceDetailsData } from "@/data/services/index";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceDetailsData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetails(slug);
  if (!service) notFound();
  return service.metadata;
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceDetails(slug);
  if (!service) notFound();

  return (
    <>
      <Navbar {...service.navbar} />
      <main id="main-content">
        <Hero {...service.hero} />
        <ImageTextSection {...service.introduction} />
        <ServicesSection {...service.solutions} />
        <ValuesSection {...service.warnings} />
        <WhyChooseSection {...service.components} />
        <ProcessSection {...service.process} />
        <WhyChooseSection {...service.whyChoose} />
        <ImageTextSection {...service.roadworthiness} />
        <Hero {...service.bookingCta} />
        <ServicesSection {...service.relatedServices} />
        <Hero {...service.closingCta} />
        <FaqSection {...service.faq} />
      </main>
      <Footer {...service.footer} />
    </>
  );
}
