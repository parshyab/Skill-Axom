import type { MetadataRoute } from "next";
import { getLocations, getNewsPosts, getPromptCategories } from "@/lib/content";
import { site } from "@/lib/site";

const staticPaths = [
  "",
  "/start",
  "/courses",
  "/prompts",
  "/tools",
  "/demos",
  "/downloads",
  "/news",
  "/about",
  "/faq",
  "/contact",
  "/careers",
  "/press",
  "/privacy",
  "/terms",
  "/locations",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["en", "as"] as const;
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${site.url}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" || path === "/news" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
      });
    }
    for (const cat of getPromptCategories()) {
      entries.push({
        url: `${site.url}/${locale}/prompts/${cat.slug}`,
        lastModified: new Date(),
      });
    }
    for (const post of getNewsPosts()) {
      if (!post.draft) {
        entries.push({
          url: `${site.url}/${locale}/news/${post.slug}`,
          lastModified: new Date(post.date),
        });
      }
    }
    for (const loc of getLocations()) {
      entries.push({
        url: `${site.url}/${locale}/locations/${loc.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.65,
      });
    }
  }

  return entries;
}