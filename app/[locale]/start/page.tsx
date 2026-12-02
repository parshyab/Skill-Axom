import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageFrame } from "@/components/PageFrame";
import { StartPathCarousel } from "@/components/StartPathCarousel";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { BreadcrumbJsonLd, HowToStartJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "start", "/start");
}

export default async function StartPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "nav" });

  return (
    <>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Start here", path: "/start" },
        ]}
      />
      <HowToStartJsonLd locale={locale} />
      <PageFrame
        locale={locale}
        compact
        title="কৰ পৰা আৰম্ভ কৰিম? (Where do I begin?)"
        description="Pick your path. Three tasks for this week—on your phone."
        breadcrumbs={[{ label: "Home", href: "" }, { label: "Start here" }]}
      >
        <StartPathCarousel locale={locale} />

        <Reveal>
          <section className="nouva-card mt-8 p-5 text-center md:p-8">
            <h2 className="font-display text-xl font-normal tracking-tight text-rice md:text-2xl">
              Finished all three?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink/75">
              You&apos;re ready for <strong className="text-rice">AI Basics</strong>.
            </p>
            <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
              <ButtonLink href={`/${locale}/courses`} variant="primary">
                See courses
              </ButtonLink>
              <ButtonLink href={`/${locale}/demos`} variant="ghost">
                {t("demos")}
              </ButtonLink>
            </div>
          </section>
        </Reveal>
      </PageFrame>
    </>
  );
}