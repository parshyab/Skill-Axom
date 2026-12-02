import { setRequestLocale } from "next-intl/server";
import { DemoGrid } from "@/components/DemoGrid";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { getDemos } from "@/lib/content";
import { BreadcrumbJsonLd, DemoVideosJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { site, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "demos", "/demos");
}

export default async function DemosPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Demos", path: "/demos" },
        ]}
      />
      <DemoVideosJsonLd locale={locale} />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Demos" }]} />
      <h1 className="text-3xl font-bold text-tea">নিজৰ চকুৰে চাওক। (See it for yourself.)</h1>
      <p className="mt-4 text-lg text-ink/85">
        One-minute videos of AI doing real tasks, start to finish, on a phone.
      </p>
      <DemoGrid locale={locale} demos={getDemos()} />
      <ButtonLink
        href={site.social.instagram || `/${locale}/demos`}
        className="mt-8"
        variant="ghost"
        target={site.social.instagram ? "_blank" : undefined}
        rel={site.social.instagram ? "noopener noreferrer" : undefined}
      >
        Follow {site.social.instagramHandle} for a new demo every week
      </ButtonLink>
    </div>
  );
}