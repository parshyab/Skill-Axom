import type { Metadata } from "next";
import { getSeo } from "./content";
import { site, type Locale } from "./site";

type SeoPage = Parameters<typeof getSeo>[0];

export function pageMetadata(
  locale: Locale,
  page: SeoPage,
  path: string,
): Metadata {
  const seo = getSeo(page);
  const title = seo[locale].title;
  const description = seo[locale].description;
  const canonical = `${site.url}/${locale}${path}`;
  const languages: Record<string, string> = {
    en: `${site.url}/en${path}`,
    as: `${site.url}/as${path}`,
    "x-default": `${site.url}/en${path}`,
  };

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.name,
      locale: locale === "as" ? "as_IN" : "en_IN",
      type: "website",
      images: [{ url: `${site.url}/og?title=${encodeURIComponent(title)}&locale=${locale}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${site.url}/og?title=${encodeURIComponent(title)}&locale=${locale}`],
    },
  };
}