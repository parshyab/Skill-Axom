import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { visuals } from "@/lib/visuals";
import { ButtonLink } from "./ui/Button";
import { HeroRotatingHeadline } from "./HeroRotatingHeadline";

export function Hero({
  h1,
  animatedHeadline,
  subLine,
  subhead,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  h1?: string;
  animatedHeadline?: boolean;
  subLine?: string;
  subhead: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}) {
  return (
    <section className="relative min-h-[min(100svh,900px)] w-full overflow-hidden md:min-h-[100svh]">
      <Image
        src={visuals.hero}
        alt=""
        fill
        priority
        className="object-cover object-[68%_center] sm:object-[62%_center] lg:object-[56%_center]"
        sizes="100vw"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden />
      <div className="relative z-10 flex min-h-[min(100svh,900px)] flex-col px-4 pb-6 pt-[calc(4.75rem+env(safe-area-inset-top,0px))] text-center sm:px-5 md:min-h-[100svh] md:px-8 md:pt-24 lg:items-stretch lg:text-left">
        <div className="mx-auto flex w-full min-w-0 max-w-[1120px] flex-1 flex-col items-center justify-center gap-4 md:gap-5 lg:items-start lg:justify-center lg:pr-[38%]">
          {animatedHeadline ? (
            <HeroRotatingHeadline align="responsive" />
          ) : (
            <h1 className="hero-glow text-balance max-w-4xl font-display text-[clamp(1.85rem,6vw+0.5rem,4.25rem)] font-normal leading-[1.05] tracking-[-0.04em] text-rice">
              {h1}
            </h1>
          )}
          {subLine ? (
            <p className="font-display text-base font-normal tracking-tight text-rice/90 md:text-lg">
              {subLine}
            </p>
          ) : null}
          <p className="mx-auto max-w-xl text-sm leading-snug text-rice/75 md:text-[15px] lg:mx-0">
            {subhead}
          </p>
          <div className="flex w-full max-w-md flex-col gap-2.5 pt-1 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start">
            <ButtonLink href={primaryHref} variant="primary" className="w-full sm:w-auto sm:min-w-[9.5rem]">
              {primaryLabel}
            </ButtonLink>
            <ButtonLink href={secondaryHref} variant="ghost" className="w-full sm:w-auto sm:min-w-[9.5rem]">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
        <p className="mx-auto flex w-full max-w-[1120px] shrink-0 items-center justify-center gap-1.5 pt-4 text-[11px] text-rice/60 lg:justify-start">
          <ChevronDown className="h-3.5 w-3.5 motion-safe:animate-bounce" aria-hidden />
          Scroll to discover
        </p>
      </div>
    </section>
  );
}