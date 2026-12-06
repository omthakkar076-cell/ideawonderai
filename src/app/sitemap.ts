import type { MetadataRoute } from "next";
import { getSeoPages, SITE_URL } from "../lib/seo-resources";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  return getSeoPages().map((page) => ({
    url: `${SITE_URL}${page.url}`,
    changeFrequency: "monthly",
    priority: page.priority
  }));
}
