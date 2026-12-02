import { setRequestLocale } from "next-intl/server";
import { LegalDraft, privacyHeadingsList } from "@/components/LegalDraft";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "terms", "/terms");
}

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LegalDraft
      locale={locale}
      title="Terms of Service"
      breadcrumb="Terms"
      path="/terms"
      headings={privacyHeadingsList()}
    />
  );
}