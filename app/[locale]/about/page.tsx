import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { PageFrame } from "@/components/PageFrame";
import { FounderSpotlight } from "@/components/FounderSpotlight";
import { CinematicBand } from "@/components/CinematicBand";
import { BreadcrumbJsonLd, PersonJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { visuals } from "@/lib/visuals";
import { whatsappUrl, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "about", "/about");
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <PersonJsonLd />
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "About", path: "/about" },
        ]}
      />
      <PageFrame
        locale={locale}
        title="AI সকলোৰে বাবে, অসমীয়াত। (AI for everyone, in Assamese.)"
        description="Every student and working person in the Northeast should be able to use AI with confidence, in the language they think in. Skill Axom exists to make that first step easy."
        image={visuals.canyon}
        breadcrumbs={[{ label: "Home", href: "" }, { label: "About" }]}
      >
        <section>
          <p className="eyebrow">Why we started</p>
          <p className="mt-4 text-sm text-ink/70 md:text-base">
            AI is changing how people study and work, but most lessons are in English and assume you
            already know the basics. In Assam and across the Northeast, that leaves out the people who
            could gain the most: a class 10 student preparing for exams, a bank employee writing reports
            late at night, a teacher who wants to keep up. We teach AI from zero, in Assamese, with
            things you can try on your phone the same day.
          </p>
        </section>

        <FounderSpotlight locale={locale} />

        <CinematicBand src={visuals.nightHills} alt="Night landscape" heightClass="my-12 h-[240px]" />

        <section>
          <p className="eyebrow">What we believe</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              {
                title: "Simple first.",
                body: "If a 14-year-old can't follow it, we rewrite it.",
              },
              {
                title: "Your language.",
                body: "Assamese for the ideas, English for the tool names you'll see on screen.",
              },
              {
                title: "Do, don't just watch.",
                body: "Every lesson ends with a task.",
              },
              {
                title: "Safe and honest.",
                body: "AI is a helper, not a shortcut to copy. We teach what not to share and how to spot fakes.",
              },
            ].map((item) => (
              <li key={item.title} className="nouva-card p-5">
                <strong className="text-rice">{item.title}</strong>{" "}
                <span className="text-ink/70">{item.body}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/${locale}/start`} variant="primary">
            {t("startLearning")}
          </ButtonLink>
          <ButtonLink href={whatsappUrl(locale)} variant="ghost">
            {t("talkToUs")}
          </ButtonLink>
        </div>
      </PageFrame>
    </>
  );
}