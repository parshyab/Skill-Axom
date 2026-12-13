"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const phrases = [
  {
    id: "as",
    label: "Assamese",
    line1: "শিক্ষক, অসমীয়াত।",
    line2: "শূন্যৰ পৰা।",
    fontClass: "hero-lang-as",
  },
  {
    id: "hi",
    label: "Hindi",
    line1: "शिक्षक, हिंदी में।",
    line2: "शून्य से।",
    fontClass: "hero-lang-hi",
  },
  {
    id: "mni",
    label: "Manipuri",
    line1: "ওজা, মনিপুরিদা।",
    line2: "শুম্নদগী।",
    fontClass: "hero-lang-mni",
  },
  {
    id: "ta",
    label: "Tamil",
    line1: "ஆசிரியர், தமிழில்.",
    line2: "ஆரம்பத்திலிருந்து.",
    fontClass: "hero-lang-ta",
  },
  {
    id: "gr",
    label: "Garo",
    line1: "Skigipa, A·chikkuo.",
    line2: "A·bachengachi.",
    fontClass: "hero-lang-gr",
  },
  {
    id: "bn",
    label: "Bengali",
    line1: "শিক্ষক, বাংলায়।",
    line2: "শূন্য থেকে।",
    fontClass: "hero-lang-as",
  },
] as const;

const ROTATE_MS = 3800;
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroRotatingHeadline({ align = "center" }: { align?: "center" | "responsive" }) {
  const responsive = align === "responsive";
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const current = phrases[index];

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % phrases.length);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [reduce]);

  return (
    <div
      className={`max-w-4xl ${responsive ? "mx-auto w-full lg:mx-0" : "mx-auto"}`}
    >
      <h1 className="hero-glow text-balance font-display text-[clamp(1.85rem,6vw+0.5rem,4.25rem)] font-normal leading-[1.12] tracking-[-0.04em] text-rice">
        <span
          className={`flex flex-col gap-2 sm:gap-3 ${responsive ? "items-center lg:items-start" : "items-center"}`}
          aria-live="polite"
        >
          <span
            className={`flex flex-wrap items-baseline gap-x-2 gap-y-1 ${responsive ? "justify-center lg:justify-start" : "justify-center"}`}
          >
            <span className="shrink-0">AI</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${current.id}-l1`}
                initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.5, ease }}
                className={`hero-headline-highlight break-anywhere ${current.fontClass}`}
                lang={current.id}
              >
                {current.line1}
              </motion.span>
            </AnimatePresence>
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={`${current.id}-l2`}
              initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.5, ease, delay: 0.05 }}
              className={`hero-headline-highlight ${current.fontClass}`}
              lang={current.id}
            >
              {current.line2}
            </motion.span>
          </AnimatePresence>
        </span>
      </h1>
      <p className="mt-2 text-[11px] tracking-wide text-ink/60 md:text-xs">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.id}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-block text-rice/80"
          >
            {current.label}
          </motion.span>
        </AnimatePresence>
        <span className="text-ink/40"> · AI teacher, in your language · from zero</span>
      </p>
    </div>
  );
}