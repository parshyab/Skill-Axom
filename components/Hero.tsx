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
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,18,0.55)_0%,rgba(8,12,18,0.35)_45%,rgba(8,12,18,0.92)_100%)]" />
      <div className="relative z-10 flex min-h-[min(100svh,900px)] flex-col px-5 pb-6 pt-24 text-center md:min-h-[100svh] md:px-8 md:pt-28">
        <div className="flex flex-1 flex-col items-center justify-center gap-4 md:gap-5">
          {animatedHeadline ? (
            <HeroRotatingHeadline />
          ) : (
            <h1 className="hero-glow font-display max-w-4xl text-[2.5rem] font-normal leading-[1.05] tracking-[-0.04em] text-rice sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              {h1}
            </h1>
          )}
          {subLine ? (
            <p className="font-display text-base font-normal tracking-tight text-rice/80 md:text-lg">
              {subLine}
            </p>
          ) : null}
          <p className="mx-auto max-w-xl text-sm leading-snug text-ink md:text-[15px]">{subhead}</p>
          <div className="flex w-full max-w-md flex-col gap-2.5 pt-1 sm:max-w-none sm:flex-row sm:justify-center">
            <ButtonLink href={primaryHref} variant="primary" className="min-w-[150px]">
              {primaryLabel}
            </ButtonLink>
            <ButtonLink href={secondaryHref} variant="ghost" className="min-w-[150px]">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
        <p className="flex shrink-0 items-center justify-center gap-1.5 pt-4 text-[11px] text-ink/65">
          <ChevronDown className="h-3.5 w-3.5 motion-safe:animate-bounce" aria-hidden />
          Scroll to discover
        </p>
      </div>
    </section>
  );
}