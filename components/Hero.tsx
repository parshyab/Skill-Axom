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
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <Image
        src={visuals.hero}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,18,0.55)_0%,rgba(8,12,18,0.35)_45%,rgba(8,12,18,0.92)_100%)]" />
      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 pb-20 pt-28 text-center md:px-8">
        {animatedHeadline ? (
          <HeroRotatingHeadline />
        ) : (
          <h1 className="hero-glow font-display max-w-4xl text-[2.5rem] font-normal leading-[1.05] tracking-[-0.04em] text-rice sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            {h1}
          </h1>
        )}
        {subLine ? (
          <p className="mt-4 font-display text-lg font-normal tracking-tight text-rice/80 md:text-xl">
            {subLine}
          </p>
        ) : null}
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ink md:text-base">{subhead}</p>
        <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <ButtonLink href={primaryHref} variant="primary" className="min-w-[160px]">
            {primaryLabel}
          </ButtonLink>
          <ButtonLink href={secondaryHref} variant="ghost" className="min-w-[160px]">
            {secondaryLabel}
          </ButtonLink>
        </div>
        <p className="mt-14 flex items-center gap-2 text-xs text-ink/70">
          <ChevronDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden />
          Scroll to discover
        </p>
      </div>
    </section>
  );
}