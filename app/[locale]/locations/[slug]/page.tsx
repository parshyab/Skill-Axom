import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { getLocation, getLocations, t } from "@/lib/content";
import { BreadcrumbJsonLd, LocationLearningJsonLd } from "@/lib/json-ld";
import { site, whatsappUrl, type Locale } from "@/lib/site";

export function generateStaticParams() {
  return getLocations().flatMap((loc) =>
    (["en", "as"] as const).map((locale) => ({ locale, slug: loc.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  const title =
    locale === "as"
      ? `${t(location.name, locale)}ত AI কোৰ্ছ – Skill Axom`
      : `AI Courses in ${t(location.name, locale)} – Skill Axom`;
  const description = t(location.intro, locale);
  const canonical = `${site.url}/${locale}/locations/${slug}`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${site.url}/en/locations/${slug}`,
        as: `${site.url}/as/locations/${slug}`,
        "x-default": `${site.url}/en/locations/${slug}`,
      },
    },
    openGraph: { title, description, url: canonical, siteName: site.name },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const location = getLocation(slug);
  if (!location) notFound();

  return (
    <div className="section-pad">
      <LocationLearningJsonLd locale={locale} slug={slug} />
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Locations", path: "/locations" },
          { name: t(location.name, locale), path: `/locations/${slug}` },
        ]}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { label: "Home", href: "" },
          { label: "Locations", href: "/locations" },
          { label: t(location.name, locale) },
        ]}
      />
      <p className="eyebrow text-tea">{t(location.district, locale)}</p>
      <h1 className="font-display mt-2 text-3xl font-normal tracking-tight text-rice md:text-4xl">
        {t(location.headline, locale)}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-ink">{t(location.intro, locale)}</p>

      <section className="mt-10 rounded-[20px] border border-border bg-surface-2/80 p-6">
        <h2 className="text-lg font-semibold text-rice">
          {locale === "as" ? "এই ঠাইত কি পাব" : "What you get here"}
        </h2>
        <ul className="mt-4 list-inside list-disc space-y-2 text-ink">
          <li>
            {locale === "as"
              ? "AI Basics আৰু AI at Work — অসমীয়া লাইভ অনলাইন"
              : "AI Basics & AI at Work — live online in Assamese"}
          </li>
          <li>
            {locale === "as"
              ? "মুক্ত prompts, ডেমো আৰু PDF গাইড"
              : "Free prompts, demos and PDF guides"}
          </li>
          <li>
            {locale === "as"
              ? "স্কুল / কলেজ / অফিচৰ বাবে ৱৰ্কশ্বপ (সময় সূচী মতি)"
              : "Workshops for schools, colleges and offices (by schedule)"}
          </li>
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={`/${locale}/courses`} variant="primary">
          {locale === "as" ? "কোৰ্ছ" : "Courses"}
        </ButtonLink>
        <ButtonLink href={`/${locale}/start`} variant="ghost">
          {locale === "as" ? "ইয়াত আৰম্ভ কৰক" : "Start here"}
        </ButtonLink>
        <ButtonLink href={whatsappUrl(locale)} variant="ghost" target="_blank">
          WhatsApp
        </ButtonLink>
      </div>
    </div>
  );
}