import { t, type LocalizedString } from "@/lib/content-types";
import type { Locale } from "@/lib/site";

export function ToolCard({
  locale,
  name,
  bestFor,
  freeToStart,
  setupGuide,
  starterPrompts,
  safetyNote,
}: {
  locale: Locale;
  name: string;
  bestFor: LocalizedString;
  freeToStart: boolean;
  setupGuide: LocalizedString;
  starterPrompts: { en: string[]; as: string[] };
  safetyNote: LocalizedString;
}) {
  const prompts = starterPrompts[locale] ?? starterPrompts.en;
  return (
    <article className="rounded-2xl border border-mist bg-white p-6">
      <h3 className="text-xl font-semibold text-tea">{name}</h3>
      <p className="mt-2 text-ink/80">
        <span className="font-medium">Best for: </span>
        {t(bestFor, locale)}
      </p>
      <p className="mt-1 text-sm text-ink/70">
        {freeToStart ? "Free to start: Yes" : "Free to start: No"}
      </p>
      <p className="mt-4 text-sm font-medium text-ink">Set it up in 1 minute</p>
      <p className="mt-1 text-sm text-ink/80">{t(setupGuide, locale)}</p>
      <p className="mt-4 text-sm font-medium text-ink">3 starter prompts</p>
      <ul className="mt-1 list-disc pl-5 text-sm text-ink/80">
        {prompts.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink/70">{t(safetyNote, locale)}</p>
    </article>
  );
}