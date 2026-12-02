import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { visuals } from "@/lib/visuals";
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
    <section className="relative -mx-4 min-h-[88vh] overflow-hidden md:-mx-[max(1rem,calc((100vw-72rem)/2))] md:min-h-[92vh]">
      <Image
        src={visuals.hero}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/90 via-surface/50 to-surface" />
      <div className="relative z-10 flex min-h-[88vh] flex-col justify-center px-4 pb-16 pt-28 md:min-h-[92vh] md:px-8">
        <div className="mx-auto w-full max-w-4xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-tea/90">
            Skill Axom · Northeast India
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-rice md:text-6xl lg:text-7xl">
            <span className="text-gradient">{h1}</span>
          </h1>
          <p className="mt-4 text-lg italic text-ink/90 md:text-xl">{subLine}</p>
          <p className="mx-auto mt-6 max-w-2xl text-base text-ink/75 md:text-lg">{subhead}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={primaryHref} variant="primary">
              {primaryLabel}
            </ButtonLink>
            <ButtonLink href={secondaryHref} variant="ghost">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
        <p className="mt-16 flex items-center justify-center gap-2 text-xs text-ink/50">
          <ChevronDown className="h-4 w-4" aria-hidden />
          Scroll to discover
        </p>
      </div>
    </section>
  );
}