"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Briefcase, ChevronLeft, ChevronRight, GraduationCap, Heart, Store } from "lucide-react";
import paths from "@/content/paths.json";
import { t, type Locale, type LocalizedString } from "@/lib/content-types";

const icons = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  store: Store,
  heart: Heart,
} as const;

type PathGuide = {
  id: string;
  number: string;
  image: string;
  icon: keyof typeof icons;
  title: LocalizedString;
  description: LocalizedString;
  highlight: boolean;
  steps: { en: string[]; as: string[] };
};

const items = paths as PathGuide[];
const ROTATE_MS = 5500;
const ease = [0.22, 1, 0.36, 1] as const;

function stepsFor(path: PathGuide, locale: Locale): string[] {
  return path.steps[locale] ?? path.steps.en;
}

export function StartPathCarousel({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = items[index];
  const Icon = icons[active.icon];
  const pathSteps = stepsFor(active, locale);

  const goTo = useCallback((next: number) => {
    const wrapped = ((next % items.length) + items.length) % items.length;
    setIndex(wrapped);
    window.history.replaceState(null, "", `#${items[wrapped].id}`);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const found = items.findIndex((p) => p.id === hash);
    if (found >= 0) setIndex(found);
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    const timer = setInterval(() => goTo(index + 1), ROTATE_MS);
    return () => clearInterval(timer);
  }, [index, paused, reduce, goTo]);

  return (
    <section
      className="-mt-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <PathTabs index={index} locale={locale} onSelect={goTo} />

      <div
        id={active.id}
        className={`scroll-mt-24 overflow-hidden rounded-[18px] border bg-surface-2 ${
          active.highlight ? "border-[#e8767a]/35" : "border-border"
        }`}
      >
        <motion.div className="relative flex h-[min(52vw,320px)] w-full items-center justify-center bg-[#0a0f16] sm:h-[min(48vw,380px)] md:h-[420px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              className="absolute inset-0 flex items-center justify-center p-1 sm:p-2"
              initial={reduce ? false : { opacity: 0, x: 48 }}
              animate={reduce ? undefined : { opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -48 }}
              transition={{ duration: 0.5, ease }}
            >
              <div className="relative h-full w-full">
                <Image
                  src={active.image}
                  alt=""
                  fill
                  priority={index === 0}
                  className="object-contain object-center"
                  sizes="(max-width: 1120px) 100vw, 1120px"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface-2 to-transparent" />
          <span className="absolute right-2 top-2 rounded-md bg-black/50 px-2 py-0.5 text-xs text-rice/90 backdrop-blur-sm">
            {active.number}
          </span>
          <div className="absolute left-2 top-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8767a]/20 text-[#e8767a] backdrop-blur-sm">
            <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </div>
          <CarouselNav onPrev={() => goTo(index - 1)} onNext={() => goTo(index + 1)} />
        </motion.div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${active.id}-copy`}
            className="border-t border-border px-4 py-4 md:px-6 md:py-5"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease }}
          >
            <h2 className="font-display text-xl tracking-tight text-rice md:text-2xl">
              {t(active.title, locale)}
            </h2>
            <p className="mt-1.5 text-sm leading-snug text-ink/75">{t(active.description, locale)}</p>

            <ol className="mt-4 space-y-2">
              {pathSteps.map((step, stepIndex) => (
                <li key={step} className="flex gap-2.5 text-sm text-ink/90">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/12 text-[11px] font-medium text-rice"
                    aria-hidden
                  >
                    {stepIndex + 1}
                  </span>
                  <span className="leading-snug">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <Link
                href={`/${locale}/prompts`}
                className="inline-flex items-center gap-0.5 font-medium text-[#e8767a] hover:text-[#f09093]"
              >
                Open prompts
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              {active.id === "student" ? (
                <Link
                  href={`/${locale}/downloads`}
                  className="inline-flex items-center gap-0.5 text-ink/70 hover:text-rice"
                >
                  Free PDFs
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              ) : null}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <PathDots index={index} onSelect={goTo} />
    </section>
  );
}

function PathTabs({
  index,
  locale,
  onSelect,
}: {
  index: number;
  locale: Locale;
  onSelect: (i: number) => void;
}) {
  return (
    <nav aria-label="Choose your path" className="mb-3 flex gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {items.map((item, i) => {
        const PathIcon = icons[item.icon];
        const selected = i === index;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(i)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] transition-colors md:text-xs ${
              selected
                ? "border-[#e8767a]/50 bg-[#e8767a]/12 text-rice"
                : "border-border bg-surface-2/60 text-ink/80 hover:border-white/15 hover:text-rice"
            }`}
            aria-current={selected ? "true" : undefined}
          >
            <PathIcon className="h-3 w-3 text-[#e8767a]" aria-hidden />
            {t(item.title, locale)}
          </button>
        );
      })}
    </nav>
  );
}

function CarouselNav({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-rice backdrop-blur-sm transition-colors hover:bg-black/55"
        aria-label="Previous path"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={onNext}
        className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-rice backdrop-blur-sm transition-colors hover:bg-black/55"
        aria-label="Next path"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </>
  );
}

function PathDots({ index, onSelect }: { index: number; onSelect: (i: number) => void }) {
  return (
    <div className="mt-3 flex justify-center gap-1.5" role="tablist" aria-label="Path progress">
      {items.map((item, i) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={i === index}
          aria-label={item.id}
          onClick={() => onSelect(i)}
          className={`h-1.5 rounded-full transition-all ${
            i === index ? "w-6 bg-[#e8767a]" : "w-1.5 bg-white/25 hover:bg-white/40"
          }`}
        />
      ))}
    </div>
  );
}