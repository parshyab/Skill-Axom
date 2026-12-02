import { setRequestLocale } from "next-intl/server";
import { LegalDraft, privacyHeadingsList } from "@/components/LegalDraft";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "privacy", "/privacy");
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <LegalDraft
      locale={locale}
      title="Privacy Policy"
      breadcrumb="Privacy"
      path="/privacy"
      headings={privacyHeadingsList()}
    />
  );
}