import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getPromptCategories } from "@/lib/content";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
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
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Prompt library", path: "/prompts" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Prompt library" }]} />
      <h1 className="text-3xl font-bold text-tea">কপি কৰক, পেষ্ট কৰক, কাম শেষ। (Copy, paste, done.)</h1>
      <p className="mt-4 text-lg text-ink/85">
        Free prompts tested in English and Assamese. Fill in the [brackets] with your own details.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/${locale}/prompts/${cat.slug}`}
              className="block rounded-2xl border border-mist bg-white px-5 py-4 font-semibold text-tea hover:border-tea"
            >
              {t(cat.label, locale)}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-10 rounded-2xl border border-mist bg-white p-5 text-sm text-ink/80">
        Never paste OTPs, passwords, Aadhaar or bank numbers into any AI tool.
      </p>
    </div>
  );
}