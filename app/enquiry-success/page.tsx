import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { contactPageData } from "@/data/contact";
import { EnquirySuccess } from "./EnquirySuccess";

export const metadata: Metadata = {
  title: "Enquiry Received | A2Z MOT Testing",
  description: "Thank you for contacting A2Z MOT Testing. Our team will review your enquiry and get back to you.",
  robots: { index: false, follow: false },
};

export default function EnquirySuccessPage() {
  return (
    <>
      <Navbar {...contactPageData.navbar} activeHref={undefined} />
      <main id="main-content"><EnquirySuccess contact={contactPageData.contact.contact} /></main>
      <Footer {...contactPageData.footer} />
    </>
  );
}
