import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { HeroStoryVideo } from "@/components/hero-story/HeroStoryVideo";
import { PromptCard } from "@/components/PromptCard";
import { PathCards } from "@/components/PathCards";
import { Steps } from "@/components/Steps";
import { GuideList } from "@/components/GuideList";
import { ButtonLink } from "@/components/ui/Button";
import { CinematicBand } from "@/components/CinematicBand";
import { FeatureSplit } from "@/components/FeatureSplit";
import { FounderSpotlight } from "@/components/FounderSpotlight";
import { StatRow } from "@/components/nouva/StatRow";
import { DashboardCard } from "@/components/nouva/DashboardCard";
import { FeatureGrid } from "@/components/nouva/FeatureGrid";
import { Reveal } from "@/components/motion/Reveal";
import { pageMetadata } from "@/lib/metadata";
import { visuals } from "@/lib/visuals";
import { site, whatsappUrl, type Locale } from "@/lib/site";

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
    subLine: "Learn AI in your language. Start from zero.",
    subhead:
      "Simple lessons, ready-to-copy prompts and step-by-step guides for school students and working professionals across the Northeast. No coding. No jargon. Just your phone.",
  };

  return (
    <div>
      <Hero
        animatedHeadline
        subLine={hero.subLine}
        subhead={hero.subhead}
        primaryHref={`/${locale}/start`}
        primaryLabel={tNav("startHere")}
        secondaryHref={`/${locale}/demos`}
        secondaryLabel={t("watchLesson")}
      />

      <HeroStoryVideo />

      <Reveal>
        <section className="border-b border-border py-4 text-center">
          <Link href={`/${locale}/start`} className="text-[13px] text-rice/70 hover:text-rice">
            New here? Take your first AI step in 10 minutes → Start here
          </Link>
        </section>
      </Reveal>

      <StatRow />

      <CinematicBand
        src={visuals.communityBand}
        alt="Students and professionals across Assam learning with phones and laptops"
        heightClass="h-[min(48vw,520px)] sm:h-[min(40vw,480px)]"
        imageClassName="object-cover object-[58%_center] sm:object-[54%_center]"
        scrim="community"
      >
        <p className="font-display max-w-xl text-left text-2xl font-normal tracking-tight text-rice md:max-w-2xl md:text-4xl">
          The way people study and work is changing. Most lessons are still only in English.
        </p>
      </CinematicBand>

      <section className="section-pad">
        <Reveal>
          <p className="eyebrow text-center">What Skill Axom does</p>
          <h2 className="mt-3 text-center font-display text-3xl font-normal tracking-tight text-rice md:text-5xl">
            Three shifts for learners in the Northeast.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <DashboardCard
            title="Copy prompts that work"
            description="Paste into ChatGPT or Gemini, fill in the brackets, press send."
            delay={0}
          />
          <DashboardCard
            title="Live classes in Assamese"
            description="Ask questions on the spot — on your phone, with no coding."
            delay={0.08}
          />
          <DashboardCard
            title="Stay safe and honest"
            description="We teach what not to share with AI and how to spot fakes."
            delay={0.16}
          />
        </div>
      </section>

      <section className="section-pad border-y border-border">
        <Reveal>
          <p className="eyebrow text-center">Try it now</p>
        </Reveal>
        <div className="mx-auto mt-8 max-w-3xl">
          <PromptCard
            categoryLabel="For working professionals · Office email"
            promptText="Act as my office assistant. Write a polite email to my manager asking for leave on [date] because [reason]. Keep it under 80 words and end with a thank-you."
            smallPrint="Paste it into ChatGPT or Gemini, fill in the brackets, press send."
            categorySlug="office-emails"
          />
        </div>
        <p className="mt-8 text-center text-[13px] text-ink/70">
          Assamese + English · No coding needed · Free prompt library · Built by people who build AI
        </p>
      </section>

      <PathCards
        locale={locale}
        heading="আপুনি কোন? (Choose your AI path)"
        subheading="Student, working professional, business owner, or parent — resources built for you."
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
        <ButtonLink href={`/${locale}/prompts`} className="mt-6" variant="primary">
          {t("openPromptLibrary")}
        </ButtonLink>
      </FeatureSplit>

      <CinematicBand src={visuals.nightHills} alt="Night hills" heightClass="h-[min(50vw,380px)]" />

      <section className="section-pad">
        <Reveal>
          <p className="eyebrow">Start with these guides</p>
          <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-rice md:text-4xl">
            Small steps, same day.
          </h2>
        </Reveal>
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

      <FeatureGrid />

      <FeatureSplit
        eyebrow="Free downloads"
        title="PDFs you can use today"
        body="Starter guide (PDF) · Prompt cards for students (PDF) · Office prompt pack (PDF)"
        imageSrc={visuals.downloadsPdfs}
        imageAlt="AI starter guide, student prompt cards, and office prompt pack PDFs"
        reverse
      >
        <ButtonLink href={`/${locale}/downloads`} variant="primary">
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
        <div className="mt-6 flex flex-col items-start gap-3">
          <ButtonLink
            href={site.social.instagram}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("followInstagram")}
          </ButtonLink>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-ink/70 underline-offset-4 transition-colors hover:text-rice hover:underline"
          >
            {site.social.instagramHandle} · instagram.com/skillassam
          </a>
        </div>
      </FeatureSplit>

      <div className="section-pad py-0">
        <FounderSpotlight locale={locale} />
      </div>

      <section className="section-pad text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-normal tracking-tight text-rice md:text-4xl">
            AI-ৰ প্ৰথম খোজ আজিয়েই দিয়ক। (Take your first AI step today.)
          </h2>
        </Reveal>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={`/${locale}/start`} variant="primary">
            {tNav("startHere")}
          </ButtonLink>
          <ButtonLink href={whatsappUrl(locale)} variant="ghost">
            {t("messageWhatsapp")}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}