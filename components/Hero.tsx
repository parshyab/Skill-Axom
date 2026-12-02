import { ButtonLink } from "./ui/Button";

export function Hero({
  h1,
  subLine,
  subhead,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  h1: string;
  subLine: string;
  subhead: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-tea px-6 py-12 text-white md:px-10 md:py-16">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-muga/20" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="relative max-w-2xl">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">{h1}</h1>
        <p className="mt-3 text-lg italic text-rice/90">{subLine}</p>
        <p className="mt-4 text-base text-rice/95 md:text-lg">{subhead}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={primaryHref} variant="primary">
            {primaryLabel}
          </ButtonLink>
          <ButtonLink href={secondaryHref} variant="ghost" className="text-tea">
            {secondaryLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}