import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { ReviewsGrid } from "@/components/ReviewsGrid/ReviewsGrid";
import { Footer } from "@/components/Footer/Footer";
import { reviewsPageData } from "@/data/reviews";
import styles from "./page.module.css";

export const metadata: Metadata = reviewsPageData.metadata;

export default function ReviewsPage() {
  return (
    <>
      <Navbar {...reviewsPageData.navbar} />
      <main id="main-content">
        <Hero {...reviewsPageData.hero} className={styles.hero} />
        <ReviewsGrid {...reviewsPageData.reviews} />
        <Hero {...reviewsPageData.bookingCta} />
      </main>
      <Footer {...reviewsPageData.footer} />
    </>
  );
}
