import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PromptCard } from "@/components/PromptCard";
import { PathCards } from "@/components/PathCards";
import { Steps } from "@/components/Steps";
import { GuideList } from "@/components/GuideList";
import { ButtonLink } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/metadata";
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

  const hero =
    locale === "as"
      ? {
          h1: "AI শিকক, অসমীয়াত। শূন্যৰ পৰা।",
          subLine: "Learn AI in Assamese. Start from zero.",
          subhead:
            "Simple lessons, ready-to-copy prompts and step-by-step guides for school students and working professionals across the Northeast. No coding. No jargon. Just your phone.",
        }
      : {
          h1: "AI শিকক, অসমীয়াত। শূন্যৰ পৰা।",
          subLine: "Learn AI in Assamese. Start from zero.",
          subhead:
            "Simple lessons, ready-to-copy prompts and step-by-step guides for school students and working professionals across the Northeast. No coding. No jargon. Just your phone.",
        };

  return (
  <div className="space-y-14">
      <Link
        href={`/${locale}/start`}
        className="block rounded-xl bg-muga/30 px-4 py-3 text-center text-sm font-semibold text-tea hover:bg-muga/40"
      >
        New here? Take your first AI step in 10 minutes → Start here
      </Link>

      <Hero
        h1={hero.h1}
        subLine={hero.subLine}
        subhead={hero.subhead}
        primaryHref={`/${locale}/start`}
        primaryLabel={tNav("startHere")}
        secondaryHref={`/${locale}/demos`}
        secondaryLabel={t("watchLesson")}
      />

      <PromptCard
        categoryLabel="For working professionals · Office email"
        promptText="Act as my office assistant. Write a polite email to my manager asking for leave on [date] because [reason]. Keep it under 80 words and end with a thank-you."
        smallPrint="Paste it into ChatGPT or Gemini, fill in the brackets, press send."
        categorySlug="office-emails"
      />

      <p className="text-center text-sm font-medium text-tea/90">
        Assamese + English · No coding needed · Free prompt library · Built by people who build AI
      </p>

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

      <section>
        <h2 className="text-2xl font-bold text-tea">Your first 10 minutes</h2>
        <div className="mt-6">
          <Steps
            steps={[
              {
                title: "Open",
                body: "ChatGPT or Gemini on your phone. Both are free.",
              },
              {
                title: "Copy",
                body: "a prompt from our library.",
              },
              {
                title: "Add",
                body: "your own details and press send. That's it, you've used AI.",
              },
            ]}
          />
        </div>
        <ButtonLink href={`/${locale}/prompts`} className="mt-6">
          {t("openPromptLibrary")}
        </ButtonLink>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-tea">Start with these guides</h2>
        <div className="mt-6">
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

      <section className="rounded-2xl border border-mist bg-white p-6">
        <h2 className="text-xl font-bold text-tea">Free downloads</h2>
        <p className="mt-2 text-ink/80">
          Starter guide (PDF) · Prompt cards for students (PDF) · Office prompt pack (PDF) → Get them free
        </p>
        <ButtonLink href={`/${locale}/downloads`} className="mt-4" variant="secondary">
          Get them free
        </ButtonLink>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-tea">Watch and learn</h2>
        <p className="mt-2 text-ink/80">One-minute lessons from our Instagram.</p>
        <ButtonLink href={`/${locale}/demos`} className="mt-4" variant="ghost">
          {t("followInstagram")}
        </ButtonLink>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-tea">Why learn with Skill Axom</h2>
        <ul className="mt-6 space-y-4">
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
            <li key={item.title} className="rounded-2xl border border-mist bg-white p-5">
              <strong className="text-tea">{item.title}</strong> {item.body}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl bg-tea px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">AI-ৰ প্ৰথম খোজ আজিয়েই দিয়ক। (Take your first AI step today.)</h2>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={`/${locale}/start`}>{tNav("startHere")}</ButtonLink>
          <ButtonLink href={whatsappUrl(locale)} variant="ghost" className="text-tea">
            {t("messageWhatsapp")}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
