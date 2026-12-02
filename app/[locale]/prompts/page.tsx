import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { PageFrame } from "@/components/PageFrame";
import { getPromptCategories } from "@/lib/content";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { visuals } from "@/lib/visuals";
import { t } from "@/lib/content";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "prompts", "/prompts");
}

export default async function PromptsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const categories = getPromptCategories();

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Prompt library", path: "/prompts" },
        ]}
      />
      <PageFrame
        locale={locale}
        title="কপি কৰক, পেষ্ট কৰক, কাম শেষ। (Copy, paste, done.)"
        description="Free prompts tested in English and Assamese. Fill in the [brackets] with your own details."
        image={visuals.nightHills}
        breadcrumbs={[{ label: "Home", href: "" }, { label: "Prompt library" }]}
      >
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <Link
                href={`/${locale}/prompts/${cat.slug}`}
                className="nouva-card block px-5 py-4 text-rice transition-colors hover:border-white/15"
              >
                {t(cat.label, locale)}
              </Link>
            </li>
          ))}
        </ul>
        <p className="nouva-card mt-10 p-5 text-sm text-ink/70">
          Never paste OTPs, passwords, Aadhaar or bank numbers into any AI tool.
        </p>
      </PageFrame>
    </>
  );
}