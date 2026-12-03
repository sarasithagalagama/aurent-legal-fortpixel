import type { MetadataRoute } from "next";
import { PRACTICE_AREAS } from "@/data/practices";
import { ATTORNEYS } from "@/data/attorneys";
import { INDUSTRIES } from "@/data/industries";
import { INSIGHTS } from "@/data/insights";

export const dynamic = "force-static";

const BASE_URL = "https://aurent.fortpixel.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/practice-areas",
    "/attorneys",
    "/industries",
    "/our-approach",
    "/insights",
    "/consultation",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/legal-disclaimer",
  ].map((route) => ({
    url: `${BASE_URL}${route}/`,
    lastModified: new Date(),
  }));

  const practiceRoutes = PRACTICE_AREAS.map((p) => ({
    url: `${BASE_URL}/practice-areas/${p.slug}/`,
    lastModified: new Date(),
  }));

  const attorneyRoutes = ATTORNEYS.map((a) => ({
    url: `${BASE_URL}/attorneys/${a.slug}/`,
    lastModified: new Date(),
  }));

  const industryRoutes = INDUSTRIES.map((i) => ({
    url: `${BASE_URL}/industries/${i.slug}/`,
    lastModified: new Date(),
  }));

  const insightRoutes = INSIGHTS.map((ins) => ({
    url: `${BASE_URL}/insights/${ins.slug}/`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...practiceRoutes,
    ...attorneyRoutes,
    ...industryRoutes,
    ...insightRoutes,
  ];
}
