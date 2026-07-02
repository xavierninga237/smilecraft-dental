import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "", "/about", "/services", "/dentists", "/testimonials", "/pricing",
    "/contact", "/privacy-policy", "/terms",
  ];
  const serviceRoutes = ["cosmetic", "implants", "whitening", "orthodontics", "emergency"]
    .map((s) => `/services/${s}`);

  return [...routes, ...serviceRoutes].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
