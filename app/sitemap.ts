import type { MetadataRoute } from "next";
import { serviceDetailsData } from "@/data/services/index";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about-us",
    "/contact-us",
    "/fleet-services",
    "/gallery",
    "/mot-test-center",
    "/reviews",
    "/services",
  ];

  const servicePages = serviceDetailsData.map(
    ({ slug }) => `/services/${encodeURIComponent(slug)}`,
  );

  return [...pages, ...servicePages].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
