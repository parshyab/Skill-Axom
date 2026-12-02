import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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

  const rows = [
    {
      id: "student",
      who: "School student",
      steps: [
        'Ask ChatGPT to explain today\'s hardest lesson "like I\'m 12, in Assamese"',
        "Turn one chapter into 10 quiz questions and test yourself",
        "Read our guide on using AI honestly for homework",
      ],
    },
    {
      id: "professional",
      who: "Working professional",
      steps: [
        "Let AI draft your next office email, then edit it",
        "Paste a long document and ask for a 5-point summary",
        "Try the Office prompt pack for one week",
      ],
    },
    {
      id: "small-business",
      who: "Small business owner",
      steps: [
        "Draft a friendly WhatsApp reply to a customer question",
        "Ask AI for three post ideas for your shop this week",
        "Browse the business prompts and use one for sales or offers",
      ],
    },
    {
      id: "parents",
      who: "Parent or family",
      steps: [
        "Set simple family rules for when kids can use AI",
        "Try one short learning activity together on a phone or tablet",
        "Read how to check AI answers before trusting them for schoolwork",
      ],
    },
  ];

  return (
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Start here", path: "/start" },
        ]}
      />
      <HowToStartJsonLd locale={locale} />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Start here" }]} />
      <h1 className="text-3xl font-bold text-tea">কৰ পৰা আৰম্ভ কৰিম? (Where do I begin?)</h1>
      <p className="mt-4 text-lg text-ink/85">
        Pick the one that sounds like you. We&apos;ll give you three small steps for this week.
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-mist bg-white">
              <th className="p-3 font-semibold text-tea">I am a…</th>
              <th className="p-3">Step 1</th>
              <th className="p-3">Step 2</th>
              <th className="p-3">Step 3</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} id={row.id} className="border-b border-mist bg-white align-top">
                <th className="p-3 font-medium text-ink">{row.who}</th>
                {row.steps.map((step) => (
                  <td key={step} className="p-3 text-ink/85">
                    {step}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-lg text-ink/90">
        Did all three? You&apos;re ready for <strong>AI Basics</strong>.{" "}
        <Link href={`/${locale}/courses`} className="font-semibold text-tea underline">
          See courses
        </Link>
      </p>
    </div>
  );
}