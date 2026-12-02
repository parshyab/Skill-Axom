import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PromptCard } from "@/components/PromptCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getPromptCategories, getPromptCategory, t } from "@/lib/content";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export function generateStaticParams() {
  return getPromptCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; category: string }>;
}) {
  const { locale, category } = await params;
  const cat = getPromptCategories().find((c) => c.slug === category);
  const title = cat ? `${t(cat.label, locale)} – Skill Axom` : "Prompts";
  return {
    ...pageMetadata(locale, "prompts", `/prompts/${category}`),
    title,
  };
}

export default async function PromptCategoryPage({
  params,
}: {
  params: Promise<{ locale: Locale; category: string }>;
}) {
  const { locale, category } = await params;
  setRequestLocale(locale);
  const data = getPromptCategory(category);
  const catMeta = getPromptCategories().find((c) => c.slug === category);
  if (!data || !catMeta) notFound();

  return (
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Prompt library", path: "/prompts" },
          { name: t(catMeta.label, locale), path: `/prompts/${category}` },
        ]}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { label: "Home", href: "" },
          { label: "Prompt library", href: "/prompts" },
          { label: t(catMeta.label, locale) },
        ]}
      />
      <h1 className="text-3xl font-bold text-tea">{t(catMeta.label, locale)}</h1>
      <p className="mt-4 text-ink/85">{t(data.intro, locale)}</p>
      <div className="mt-8 space-y-6">
        {data.prompts.map((prompt) => (
          <PromptCard
            key={prompt.id}
            categoryLabel={t(prompt.label, locale)}
            promptText={prompt.text}
            smallPrint={t(prompt.safetyNote, locale)}
            categorySlug={category}
          />
        ))}
        {data.prompts.length === 0 ? (
          <p className="text-ink/70">TODO: Add more prompts in content/prompts/{category}.json</p>
        ) : null}
      </div>
      <p className="mt-10 text-sm text-ink/80">
        Never paste OTPs, passwords, Aadhaar or bank numbers into any AI tool.
      </p>
    </div>
  );
}