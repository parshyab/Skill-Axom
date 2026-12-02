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
    <article className="rounded-2xl border border-mist bg-white p-6 md:p-8">
      <h2 className="text-2xl font-bold text-tea">{title}</h2>
      <p className="mt-2 font-medium text-ink/80">For: {audience}</p>
      <p className="mt-4 font-semibold text-ink">You&apos;ll learn to:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">
        {learnItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink/80">{formatLine}</p>
      <p className="mt-4 text-lg font-semibold text-ink">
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