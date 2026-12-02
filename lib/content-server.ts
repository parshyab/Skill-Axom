import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import categories from "@/content/prompts/categories.json";
import plans from "@/content/plans.json";
import tools from "@/content/tools.json";
import demos from "@/content/demos.json";
import downloads from "@/content/downloads.json";
import faqs from "@/content/faqs.json";
import seo from "@/content/seo.json";
import locations from "@/content/locations.json";
import type { LocalizedString } from "./content-types";

const promptDir = path.join(process.cwd(), "content/prompts");

export function getPlans() {
  return plans;
}

export function getTools() {
  return tools;
}

export function getDemos() {
  return demos;
}

export function getDownloads() {
  return downloads;
}

export function getFaqs() {
  return faqs;
}

export function getLocations() {
  return locations;
}

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug) ?? null;
}

export function getSeo(page: keyof typeof seo) {
  return seo[page];
}

export function getPromptCategories() {
  return categories;
}

export function getPromptCategory(slug: string) {
  const file = path.join(promptDir, `${slug}.json`);
  if (!fs.existsSync(file)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(file, "utf8")) as {
    category: string;
    intro: LocalizedString;
    prompts: Array<{
      id: string;
      label: LocalizedString;
      text: string;
      safetyNote: LocalizedString;
    }>;
  };
}

export function getNewsPosts() {
  const dir = path.join(process.cwd(), "content/news");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dir, filename), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: data.slug as string,
        draft: Boolean(data.draft),
        date: data.date as string,
        title: data.title as LocalizedString,
        content,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getNewsPost(slug: string) {
  return getNewsPosts().find((p) => p.slug === slug) ?? null;
}