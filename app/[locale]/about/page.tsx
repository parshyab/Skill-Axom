import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BreadcrumbJsonLd, PersonJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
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
    <div>
      <PersonJsonLd />
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "About", path: "/about" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "About" }]} />
      <h1 className="text-3xl font-bold text-tea">AI সকলোৰে বাবে, অসমীয়াত। (AI for everyone, in Assamese.)</h1>
      <p className="mt-4 text-lg text-ink/85">
        Every student and working person in the Northeast should be able to use AI with confidence, in
        the language they think in. Skill Axom exists to make that first step easy.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-tea">Why we started</h2>
        <p className="mt-3 text-ink/85">
          AI is changing how people study and work, but most lessons are in English and assume you
          already know the basics. In Assam and across the Northeast, that leaves out the people who
          could gain the most: a class 10 student preparing for exams, a bank employee writing reports
          late at night, a teacher who wants to keep up. We teach AI from zero, in Assamese, with
          things you can try on your phone the same day.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-tea">Our founder</h2>
        <p className="mt-3 text-ink/85">
          <strong>Parshya Bora</strong> is an IIT graduate in Computer Science (with a minor in
          Human–Computer Interaction) with over 9 years of experience building technology products. He
          has worked with companies including Nykaa, OnePlus, Wubble AI and Avalara, building AI into
          their products. Before Skill Axom, he founded Curiosify, an AI-powered learning platform used
          by 150+ institutions, which raised investment from Antler and 1337 Ventures and was later
          acquired.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-tea">The team</h2>
        <p className="mt-3 text-ink/85">
          <strong>Anwesha Phukan</strong> holds an MSc in Microbiology and leads Skill Axom&apos;s
          lessons on Instagram. She studied science, not computers, which is why she explains AI the
          way a beginner needs to hear it.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-tea">What we believe</h2>
        <ul className="mt-4 space-y-3 text-ink/85">
          <li>
            <strong>Simple first.</strong> If a 14-year-old can&apos;t follow it, we rewrite it.
          </li>
          <li>
            <strong>Your language.</strong> Assamese for the ideas, English for the tool names
            you&apos;ll see on screen.
          </li>
          <li>
            <strong>Do, don&apos;t just watch.</strong> Every lesson ends with a task.
          </li>
          <li>
            <strong>Safe and honest.</strong> AI is a helper, not a shortcut to copy. We teach what not
            to share and how to spot fakes.
          </li>
        </ul>
      </section>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={`/${locale}/start`} variant="secondary">
          {t("startLearning")}
        </ButtonLink>
        <ButtonLink href={whatsappUrl(locale)} variant="ghost">
          {t("talkToUs")}
        </ButtonLink>
      </div>
    </div>
  );
}
