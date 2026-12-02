"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_SHOTS } from "@/lib/hero-story/config";

type HeroStoryStepRailProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
  className?: string;
};

export function HeroStoryStepRail({
  activeIndex,
  onSelect,
  className = "",
}: HeroStoryStepRailProps) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ top: 0, height: 40, width: 88 });

  useLayoutEffect(() => {
    const list = listRef.current;
    const btn = btnRefs.current[activeIndex];
    if (!list || !btn) return;
    const listRect = list.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    setPill({
      top: btnRect.top - listRect.top,
      height: btnRect.height,
      width: Math.max(btnRect.width, 72),
    });
  }, [activeIndex]);

  return (
    <nav
      className={`hero-step-rail ${className}`}
      aria-label="Story steps"
    >
      <div className="hero-step-dots" aria-hidden />
      <div ref={listRef} className="relative z-10 flex flex-col items-start gap-0.5">
        <motion.span
          aria-hidden
          className="pointer-events-none absolute left-0 rounded-full border border-white/[0.18] bg-white/[0.14] shadow-[0_8px_24px_rgba(0,0,0,0.25)] backdrop-blur-md"
          initial={false}
          animate={{
            top: pill.top,
            height: pill.height,
            width: pill.width,
          }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 420, damping: 38, mass: 0.82 }
          }
          style={{ position: "absolute" }}
        />
        {HERO_SHOTS.map((shot, i) => {
          const active = i === activeIndex;
          return (
            <button
              key={shot.id}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              type="button"
              onClick={() => onSelect(i)}
              aria-current={active ? "step" : undefined}
              aria-label={shot.stepLabel}
              className={`relative z-10 rounded-full px-3.5 py-2 text-left text-[13px] font-light tracking-[0.06em] transition-colors duration-300 md:text-sm ${
                active ? "font-medium text-white" : "text-white/38 hover:text-white/72"
              }`}
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {active ? shot.stepLabel : String(shot.id).padStart(2, "0")}
            </button>
          );
        })}
      </div>
    </nav>
  );
}