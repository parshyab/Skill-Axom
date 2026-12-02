import { t } from "@/lib/content-types";
import { getPlans } from "@/lib/content-server";
import { formatInr, type Locale } from "@/lib/site";
import { PlanCTA } from "./PlanCTA";

const features = [
  { key: "basicsWork", label: "AI Basics + AI at Work (recordings)" },
  { key: "newCourses", label: "Every new course added during the year" },
  { key: "prompts", label: "Full prompt library + premium prompt packs" },
  { key: "downloads", label: "All downloads: guides, templates, resource packs" },
  { key: "toolsDir", label: "AI tools directory with setup guides" },
  { key: "digest", label: "Weekly AI news digest on WhatsApp" },
  { key: "qa", label: "Monthly live Q&A" },
  { key: "community", label: "Members' WhatsApp community" },
  { key: "liveBatches", label: "Every live batch of every course" },
  { key: "doubtCall", label: "1:1 doubt call every month" },
  { key: "homework", label: "Real-task homework with feedback" },
  { key: "certs", label: "Certificates for each course" },
  { key: "priority", label: "Priority seats at workshops and events" },
] as const;

const matrix: Record<(typeof features)[number]["key"], [boolean, boolean]> = {
  basicsWork: [true, true],
  newCourses: [true, true],
  prompts: [true, true],
  downloads: [true, true],
  toolsDir: [true, true],
  digest: [true, true],
  qa: [true, true],
  community: [true, true],
  liveBatches: [false, true],
  doubtCall: [false, true],
  homework: [false, true],
  certs: [false, true],
  priority: [false, true],
};

export function PricingTable({
  locale,
  heading,
  subcols,
}: {
  locale: Locale;
  heading: string;
  subcols: { learner: string; pro: string; bestFor: string; price: string };
}) {
  const plans = getPlans().yearly;
  return (
    <section className="mt-12">
      <h2 className="font-display text-3xl font-normal tracking-tight text-rice md:text-4xl">{heading}</h2>
      <div className="mt-6 hidden overflow-x-auto md:block">
        <table className="nouva-card w-full min-w-[640px] overflow-hidden border-collapse text-left text-sm text-ink">
          <thead>
            <tr className="border-b border-border">
              <th className="p-3" />
              <th className="p-3 font-medium text-rice">
                {t(plans[0].name, locale)}
              </th>
              <th className="p-3 font-medium text-rice">
                {t(plans[1].name, locale)}
              </th>
            </tr>
            <tr className="border-b border-border bg-white/5">
              <th className="p-3 text-ink/70">{subcols.price}</th>
              <td className="p-3 font-medium">{formatInr(plans[0].price)} / year</td>
              <td className="p-3 font-medium">{formatInr(plans[1].price)} / year</td>
            </tr>
            <tr className="border-b border-border">
              <th className="p-3 text-ink/70">{subcols.bestFor}</th>
              <td className="p-3 text-ink/80">
                Self-paced learners who want everything recorded
              </td>
              <td className="p-3 text-ink/80">
                People who want live classes and personal help
              </td>
            </tr>
          </thead>
          <tbody>
            {features.map((f) => (
              <tr key={f.key} className="border-b border-border bg-transparent">
                <th className="p-3 font-normal text-ink/90">{f.label}</th>
                <td className="p-3 text-center">{matrix[f.key][0] ? "✓" : ""}</td>
                <td className="p-3 text-center">{matrix[f.key][1] ? "✓" : ""}</td>
              </tr>
            ))}
            <tr>
              <td />
              <td className="p-3">
                <PlanCTA
                  locale={locale}
                  label="Join Yearly Learner"
                  planId="yearly-learner"
                  leadInterest="Yearly Learner"
                  razorpayKey="yearlyLearner"
                />
              </td>
              <td className="p-3">
                <PlanCTA
                  locale={locale}
                  label="Join Yearly Pro"
                  planId="yearly-pro"
                  leadInterest="Yearly Pro"
                  razorpayKey="yearlyPro"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-6 grid gap-4 md:hidden">
        {(["yearly-learner", "yearly-pro"] as const).map((id, col) => {
          const plan = plans[col];
          const razorpayKey = col === 0 ? "yearlyLearner" : "yearlyPro";
          return (
            <div key={id} className="nouva-card p-5 md:p-6">
              <h3 className="text-xl font-medium text-rice">{t(plan.name, locale)}</h3>
              <p className="mt-1 font-medium text-rice">{formatInr(plan.price)} / year</p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                {features.map((f) =>
                  matrix[f.key][col] ? (
                    <li key={f.key}>✓ {f.label}</li>
                  ) : null,
                )}
              </ul>
              <PlanCTA
                locale={locale}
                label={col === 0 ? "Join Yearly Learner" : "Join Yearly Pro"}
                planId={id}
                leadInterest={plan.leadInterest}
                razorpayKey={razorpayKey}
                className="mt-4 w-full"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
