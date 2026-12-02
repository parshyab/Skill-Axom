import { setRequestLocale } from "next-intl/server";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";
import { ContactClient } from "./ContactClient";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <ContactClient locale={locale} />
    </>
  );
}