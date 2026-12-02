import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { site, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "careers", "/careers");
}

export default async function CareersPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Careers", path: "/careers" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Careers" }]} />
      <h1 className="text-3xl font-bold text-tea">Teach AI to the Northeast with us.</h1>
      <p className="mt-4 text-lg text-ink/85">
        We&apos;re looking for creators, teachers and builders who explain things simply in Assamese,
        Bodo, Bengali or English.
      </p>
      <ButtonLink href={`mailto:${site.careersEmail}`} className="mt-6" variant="secondary">
        {t("sendWork")} ({site.careersEmail})
      </ButtonLink>
    </div>
  );
}