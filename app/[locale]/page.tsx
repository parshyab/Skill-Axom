import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PromptCard } from "@/components/PromptCard";
import { PathCards } from "@/components/PathCards";
import { Steps } from "@/components/Steps";
import { GuideList } from "@/components/GuideList";
import { ButtonLink } from "@/components/ui/Button";
import { CinematicBand } from "@/components/CinematicBand";
import { FeatureSplit } from "@/components/FeatureSplit";
import { FounderSpotlight } from "@/components/FounderSpotlight";
import { pageMetadata } from "@/lib/metadata";
import { visuals } from "@/lib/visuals";
import { whatsappUrl, type Locale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "home", "");
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });
  const tNav = await getTranslations({ locale, namespace: "nav" });

  const hero = {
    h1: "AI শিকক, অসমীয়াত। শূন্যৰ পৰা।",
    subLine: "Learn AI in Assamese. Start from zero.",
    subhead:
      "Simple lessons, ready-to-copy prompts and step-by-step guides for school students and working professionals across the Northeast. No coding. No jargon. Just your phone.",
  };

  return (
    <div className="space-y-0">
      <Hero
        h1={hero.h1}
        subLine={hero.subLine}
        subhead={hero.subhead}
        primaryHref={`/${locale}/start`}
        primaryLabel={tNav("startHere")}
        secondaryHref={`/${locale}/demos`}
        secondaryLabel={t("watchLesson")}
      />

      <section className="section-pad border-b border-border py-8 text-center">
        <Link
          href={`/${locale}/start`}
          className="text-sm font-medium text-tea hover:text-rice"
        >
          New here? Take your first AI step in 10 minutes → Start here
        </Link>
      </section>

      <CinematicBand src={visuals.canyon} alt="Canyon at dusk">
        <p className="max-w-2xl text-xl font-semibold text-rice md:text-2xl">
          The way people study and work is changing. Most lessons are still only in English.
        </p>
      </CinematicBand>

      <section className="section-pad">
        <p className="eyebrow text-center">Try it now</p>
        <div className="mx-auto mt-8 max-w-3xl">
          <PromptCard
            categoryLabel="For working professionals · Office email"
            promptText="Act as my office assistant. Write a polite email to my manager asking for leave on [date] because [reason]. Keep it under 80 words and end with a thank-you."
            smallPrint="Paste it into ChatGPT or Gemini, fill in the brackets, press send."
            categorySlug="office-emails"
          />
        </div>
        <p className="mt-8 text-center text-sm text-ink/60">
          Assamese + English · No coding needed · Free prompt library · Built by people who build AI
        </p>
      </section>

      <PathCards
        locale={locale}
        heading="আপুনি কোন? (Which one are you?)"
        student={{
          title: "School students",
          body: "Understand hard lessons in simple Assamese, revise faster before exams, and learn to use AI honestly for homework.",
          cta: "Student path",
        }}
        professional={{
          title: "Working professionals (25+)",
          body: "Write emails and reports in minutes, make presentations, handle Excel, and keep your skills current as AI changes your workplace.",
          cta: "Professional path",
        }}
      />

      <FeatureSplit
        eyebrow="Your first 10 minutes"
        title="Open. Copy. Send."
        body="ChatGPT or Gemini on your phone — both free. Copy a prompt from our library, add your details, press send. That's it, you've used AI."
        imageSrc={visuals.learning}
        imageAlt="Warm light over hills"
      >
        <Steps
          steps={[
            { title: "Open", body: "ChatGPT or Gemini on your phone. Both are free." },
            { title: "Copy", body: "a prompt from our library." },
            {
              title: "Add",
              body: "your own details and press send. That's it, you've used AI.",
            },
          ]}
        />
        <ButtonLink href={`/${locale}/prompts`} className="mt-6">
          {t("openPromptLibrary")}
        </ButtonLink>
      </FeatureSplit>

      <CinematicBand src={visuals.nightHills} alt="Night hills" heightClass="h-[340px]" />

      <section className="section-pad">
        <p className="eyebrow">Start with these guides</p>
        <h2 className="mt-2 text-3xl font-bold text-rice">Small steps, same day.</h2>
        <div className="mt-8">
          <GuideList
            items={[
              {
                title: "What is AI? Explained in Assamese.",
                description: "Where the word came from and what it means for you.",
              },
              {
                title: "ChatGPT in Assamese: your first week.",
                description: "Seven small tasks, one a day.",
              },
              {
                title: "AI at work: 5 tasks to hand over today.",
                description: "Emails, summaries, slides, Excel, meeting notes.",
              },
            ]}
          />
        </div>
      </section>

      <FeatureSplit
        eyebrow="Free downloads"
        title="PDFs you can use today"
        body="Starter guide (PDF) · Prompt cards for students (PDF) · Office prompt pack (PDF)"
        imageSrc={visuals.founderPortrait}
        imageAlt="Skill Axom founder portrait"
        reverse
      >
        <ButtonLink href={`/${locale}/downloads`} variant="secondary">
          Get them free
        </ButtonLink>
      </FeatureSplit>

      <FeatureSplit
        eyebrow="Watch and learn"
        title="One-minute lessons from our Instagram"
        body="Real tasks on a phone — study plans, emails, quizzes, and more."
        imageSrc={visuals.canyon}
        imageAlt="Cinematic landscape"
      >
        <ButtonLink href={`/${locale}/demos`} variant="ghost">
          {t("followInstagram")}
        </ButtonLink>
      </FeatureSplit>

      <section className="section-pad bg-surface-2/50">
        <p className="eyebrow text-center">Why learn with Skill Axom</p>
        <ul className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-2">
          {[
            {
              title: "Assamese first.",
              body: "We teach in the language you think in, with English for the tech words.",
            },
            {
              title: "Built by practitioners.",
              body: "Our founder builds AI products for companies like Nykaa and OnePlus.",
            },
            {
              title: "Practical, not theory.",
              body: "Every lesson ends with something you do on your phone the same day.",
            },
            {
              title: "Safe and honest.",
              body: "We teach what not to share with AI and how to spot fakes.",
            },
          ].map((item) => (
            <li key={item.title} className="glass-card p-5">
              <strong className="text-tea">{item.title}</strong>{" "}
              <span className="text-ink/75">{item.body}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="section-pad py-0">
        <FounderSpotlight locale={locale} />
      </div>

      <section className="section-pad text-center">
        <h2 className="text-2xl font-bold text-rice md:text-3xl">
          AI-ৰ প্ৰথম খোজ আজিয়েই দিয়ক। (Take your first AI step today.)
        </h2>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={`/${locale}/start`}>{tNav("startHere")}</ButtonLink>
          <ButtonLink href={whatsappUrl(locale)} variant="ghost">
            {t("messageWhatsapp")}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}