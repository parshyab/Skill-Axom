import { formatInr } from "@/lib/site";
import { PlanCTA } from "./PlanCTA";
import type { Locale } from "@/lib/site";

export function CourseCard({
  locale,
  title,
  audience,
  learnItems,
  formatLine,
  price,
  planId,
  leadInterest,
  razorpayKey,
  buttonLabel,
}: {
  locale: Locale;
  title: string;
  audience: string;
  learnItems: string[];
  formatLine: string;
  price: number;
  planId: string;
  leadInterest: string;
  razorpayKey: "aiBasics" | "aiAtWork";
  buttonLabel: string;
}) {
  return (
    <article className="nouva-card p-6 md:p-8">
      <h2 className="font-display text-2xl font-normal tracking-tight text-rice md:text-3xl">{title}</h2>
      <p className="mt-2 text-sm text-ink/70">For: {audience}</p>
      <p className="mt-4 text-sm font-medium text-rice">You&apos;ll learn to:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/70">
        {learnItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink/80">{formatLine}</p>
      <p className="mt-4 text-lg font-medium text-rice">
        Fee: {formatInr(price)} (one-time)
      </p>
      <PlanCTA
        locale={locale}
        label={buttonLabel}
        planId={planId}
        leadInterest={leadInterest}
        razorpayKey={razorpayKey}
        className="mt-5"
      />
    </article>
  );
}