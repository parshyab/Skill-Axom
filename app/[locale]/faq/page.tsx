import { setRequestLocale } from "next-intl/server";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageShell } from "@/components/PageShell";
import { getFaqs, t } from "@/lib/content";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "faq", "/faq");
}

export default async function FAQPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const items = getFaqs().map((item) => ({
    question: t(item.question, locale),
    answer: t(item.answer, locale),
  }));

  return (
    <PageShell>
      <FAQJsonLd locale={locale} />
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "FAQ", path: "/faq" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "FAQ" }]} />
      <h1 className="page-title text-tea">সঘনাই সোধা প্ৰশ্ন (Frequently asked questions)</h1>
      <div className="mt-8 min-w-0">
        <FAQAccordion items={items} />
      </div>
    </PageShell>
  );
}