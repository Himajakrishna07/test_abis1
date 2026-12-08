import { MetadataRoute } from "next";
import { jobs } from "@/data/jobs";

// PREVIEW SAFETY: No canonical URLs pointing at akshayaitsolutions.com until owner approves.
// Uses env var NEXT_PUBLIC_SITE_URL; falls back to preview domain placeholder.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://test-abis1.vercel.app";
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/who-we-are",
    "/services",
    "/services/permanent-recruitment",
    "/services/contract-staffing",
    "/services/executive-search-rpo",
    "/services/corporate-training",
    "/services/hr-services",
    "/services/application-development",
    "/semiconductor",
    "/automotive",
    "/it-digital-technology",
    "/ai-data-technology",
    "/model-n",
    "/industries",
    "/clients",
    "/business-practices",
    "/life-at-abis",
    "/careers",
    "/contact",
  ];

  const jobRoutes = jobs.map((job) => `/careers/${job.id}`);

  return [...staticRoutes, ...jobRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.8 : 0.7,
  }));
}
