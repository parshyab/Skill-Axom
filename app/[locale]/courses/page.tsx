import { setRequestLocale } from "next-intl/server";
import { CourseCard } from "@/components/CourseCard";
import { PricingTable } from "@/components/PricingTable";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InnerPage } from "@/components/InnerPage";
import { CinematicBand } from "@/components/CinematicBand";
import { Steps } from "@/components/Steps";
import { visuals } from "@/lib/visuals";
import { getPlans } from "@/lib/content";
import { BreadcrumbJsonLd, CourseOffersJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { whatsappUrl, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "courses", "/courses");
}

const basicsLearn = [
  "Use ChatGPT, Gemini and other free tools confidently",
  "Write prompts that get useful answers the first time",
  "Study smarter: summaries, notes, quizzes from your own textbook",
  "Write emails, letters and applications in English and Assamese",
  "Spot AI fakes and keep your data safe",
];

const workLearn = [
  "Turn hours of report writing, Excel and slide work into minutes",
  "Set up AI as your personal assistant for meetings, notes and follow-ups",
  "Use AI tools for presentations, images and short videos",
  "Build simple automations without coding",
  "Show AI skills on your CV and in interviews",
];

export default async function CoursesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const plans = getPlans();

  return (
  <>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Courses", path: "/courses" },
        ]}
      />
      <CourseOffersJsonLd locale={locale} />
      <div className="mx-auto max-w-6xl px-4">
        <Breadcrumbs
          locale={locale}
          items={[{ label: "Home", href: "" }, { label: "Courses" }]}
        />
      </div>
      <InnerPage
        title="লাইভ ক্লাছ, অসমীয়াত। প্ৰশ্ন সোধক, সেইদিনাই উত্তৰ পাওক। (Live classes in Assamese. Ask questions, get answers on the spot.)"
        description="Small online batches, taught live by the Skill Axom team. No coding, no laptop needed for the first course: your phone is enough."
        image={visuals.canyon}
        imageAlt="Courses hero"
      >

      <div className="mt-10 space-y-8">
        <CourseCard
          locale={locale}
          title="Course 1: AI Basics"
          audience="complete beginners, students and working professionals."
          learnItems={basicsLearn}
          formatLine="[x] live sessions · recordings to watch again · WhatsApp doubt group · certificate of completion"
          price={plans.courses[0].price}
          planId="ai-basics"
          leadInterest="AI Basics"
          razorpayKey="aiBasics"
          buttonLabel="Reserve my seat"
        />
        <CourseCard
          locale={locale}
          title="Course 2: AI at Work"
          audience="working professionals 25+ who finished AI Basics or already use ChatGPT."
          learnItems={workLearn}
          formatLine="[x] live sessions · real office tasks as homework · 1:1 doubt call · certificate"
          price={plans.courses[1].price}
          planId="ai-at-work"
          leadInterest="AI at Work"
          razorpayKey="aiAtWork"
          buttonLabel="Reserve my seat"
        />
      </div>

      <PricingTable
        locale={locale}
        heading="Yearly plans: learn everything, all year"
        subcols={{ price: "Price", bestFor: "Best for", learner: "Yearly Learner", pro: "Yearly Pro" }}
      />

      <p className="mt-6 text-ink/80">
        Not sure yet? Start with AI Basics at ₹499 and upgrade whenever you&apos;re ready.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-tea">How it works</h2>
        <div className="mt-6">
          <Steps
            steps={[
              { title: "Reserve", body: "your seat with the form (2 minutes)." },
              { title: "Get", body: "a WhatsApp message with the batch dates and joining link." },
              {
                title: "Join",
                body: "live, ask in Assamese or English, and do the small task after each class.",
              },
            ]}
          />
        </div>
      </section>

      <CinematicBand src={visuals.learning} alt="Learning path" heightClass="h-[200px]" />
      <p className="mt-8 glass-card p-5 text-ink/85">
        <strong>Not sure which one?</strong> Start with AI Basics. If you already use ChatGPT every
        week, go straight to AI at Work. Still unsure?{" "}
        <a href={whatsappUrl(locale)} className="font-semibold text-tea underline">
          Message us on WhatsApp
        </a>{" "}
        and we&apos;ll tell you honestly.
      </p>
      </InnerPage>
  </>
  );
}
