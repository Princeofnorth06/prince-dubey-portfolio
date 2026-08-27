import type { MetadataRoute } from "next";
import { absoluteUrl, sitemapEntries } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries().flatMap((entry) => {
    const url = absoluteUrl(entry.path);
    if (!url) return [];
    return [{ url }];
  });
}
