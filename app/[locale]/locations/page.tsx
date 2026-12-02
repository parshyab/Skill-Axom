import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { getLocations, t } from "@/lib/content";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "locations", "/locations");
}

export default async function LocationsIndexPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const locations = getLocations();

  return (
    <div className="section-pad">
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Locations", path: "/locations" },
        ]}
      />
      <Breadcrumbs
        locale={locale}
        items={[{ label: "Home", href: "" }, { label: "Locations" }]}
      />
      <h1 className="font-display text-3xl font-normal tracking-tight text-rice md:text-4xl">
        {locale === "as"
          ? "অসম আৰু উত্তৰ-পূবৰ চহৰ-জিলাত AI শিকিব"
          : "Learn AI across Assam & Northeast cities"}
      </h1>
      <p className="mt-4 max-w-2xl text-ink">
        {locale === "as"
          ? "লাইভ অনলাইন কোৰ্ছ সকলো ঠাইতে উপলব্ধ। সময় মতি স্থানীয় ৱৰ্কশ্বপো কৰোঁ।"
          : "Live online courses are available everywhere. We also run in-person workshops when scheduled."}
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((loc) => (
          <li key={loc.slug}>
            <Link
              href={`/${locale}/locations/${loc.slug}`}
              className="nouva-card block h-full p-5 transition-colors hover:border-white/20"
            >
              <span className="eyebrow text-tea">{t(loc.district, locale)}</span>
              <h2 className="mt-2 text-xl font-semibold text-rice">{t(loc.headline, locale)}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-ink">{t(loc.intro, locale)}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href={`/${locale}/courses`} variant="primary">
          {locale === "as" ? "কোৰ্ছ চাওক" : "View courses"}
        </ButtonLink>
        <ButtonLink href={`/${locale}/contact`} variant="ghost">
          {locale === "as" ? "ৱৰ্কশ্বপ বুক কৰক" : "Book a workshop"}
        </ButtonLink>
      </div>
    </div>
  );
}