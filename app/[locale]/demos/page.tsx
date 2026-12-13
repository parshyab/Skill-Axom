import { setRequestLocale } from "next-intl/server";
import { DemoGrid } from "@/components/DemoGrid";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageShell } from "@/components/PageShell";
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
    <PageShell>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Demos", path: "/demos" },
        ]}
      />
      <DemoVideosJsonLd locale={locale} />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Demos" }]} />
      <h1 className="page-title text-tea">নিজৰ চকুৰে চাওক। (See it for yourself.)</h1>
      <p className="prose-width mt-4">
        One-minute videos of AI doing real tasks, start to finish, on a phone.
      </p>
      <div className="mt-8 min-w-0">
        <DemoGrid locale={locale} demos={getDemos()} />
      </div>
      <ButtonLink
        href={site.social.instagram || `/${locale}/demos`}
        className="mt-8 w-full sm:w-auto"
        variant="ghost"
        target={site.social.instagram ? "_blank" : undefined}
        rel={site.social.instagram ? "noopener noreferrer" : undefined}
      >
        Follow {site.social.instagramHandle} for a new demo every week
      </ButtonLink>
    </PageShell>
  );
}