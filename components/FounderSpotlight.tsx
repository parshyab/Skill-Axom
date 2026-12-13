"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { visuals } from "@/lib/visuals";
import type { Locale } from "@/lib/site";

const stars: Array<{ top: string; left: string; size: number; opacity: number }> = [
  { top: "8%", left: "12%", size: 2, opacity: 0.5 },
  { top: "14%", left: "28%", size: 1, opacity: 0.35 },
  { top: "22%", left: "6%", size: 1, opacity: 0.25 },
  { top: "18%", left: "45%", size: 2, opacity: 0.4 },
  { top: "32%", left: "18%", size: 1, opacity: 0.3 },
  { top: "38%", left: "8%", size: 2, opacity: 0.45 },
  { top: "42%", left: "35%", size: 1, opacity: 0.2 },
  { top: "55%", left: "14%", size: 1, opacity: 0.35 },
  { top: "62%", left: "42%", size: 2, opacity: 0.3 },
  { top: "70%", left: "10%", size: 1, opacity: 0.25 },
  { top: "76%", left: "30%", size: 2, opacity: 0.4 },
  { top: "84%", left: "20%", size: 1, opacity: 0.3 },
  { top: "12%", left: "72%", size: 1, opacity: 0.2 },
  { top: "28%", left: "58%", size: 2, opacity: 0.35 },
  { top: "48%", left: "52%", size: 1, opacity: 0.25 },
  { top: "65%", left: "68%", size: 1, opacity: 0.3 },
  { top: "78%", left: "55%", size: 2, opacity: 0.35 },
  { top: "8%", left: "88%", size: 1, opacity: 0.25 },
  { top: "35%", left: "82%", size: 2, opacity: 0.3 },
  { top: "52%", left: "78%", size: 1, opacity: 0.2 },
];

const stats = [
  { value: "150+", label: "institutions on Curiosify" },
  { value: "60K", label: "Curio AI users, 6 months" },
  { value: "9+ yrs", label: "building with AI" },
] as const;

const founderCopy = {
  badge: "Two-time AI Founder · IIT Computer Science",
  title: "Built by a two-time AI founder",
  p1:
    "Parshya Bora, founder of Skill Axom, has spent 9+ years building AI products, from Avalara’s AI tax assistant to applied AI at Nykaa and OnePlus. He built Curiosify, an AI learning platform used by 150+ institutions and later acquired, and Curio AI, which reached 60K users in just six months.",
  p2: "Now he's bringing that experience home, teaching the Northeast to use AI in its own language.",
};

const ease = [0.22, 1, 0.36, 1] as const;

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease, delay: 0.15 + i * 0.08 },
  }),
};

export function FounderSpotlight({ locale: _locale }: { locale: Locale }) {
  const reduce = useReducedMotion();

  return (
    <section className="py-12 md:py-16">
      <motion.article
        className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0b1424]"
        initial={reduce ? false : { opacity: 0, y: 32 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease }}
      >
        <motion.div
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#2563eb]/25 blur-[90px]"
          animate={reduce ? undefined : { opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#0d1a30_0%,#0a1220_45%,#080c12_100%)]"
          aria-hidden
        />

        <div className="relative grid md:grid-cols-2 md:items-stretch">
          <div className="relative aspect-[3/4] w-full min-h-[min(88vw,520px)] overflow-hidden sm:aspect-[4/5] md:aspect-auto md:min-h-[560px] lg:min-h-[600px]">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_40%_50%,rgba(37,99,235,0.14)_0%,transparent_72%)]"
              aria-hidden
            />
            {stars.map((star, i) => (
              <motion.span
                key={i}
                className="pointer-events-none absolute rounded-full bg-white"
                style={{
                  top: star.top,
                  left: star.left,
                  width: star.size,
                  height: star.size,
                }}
                initial={{ opacity: star.opacity }}
                animate={
                  reduce
                    ? { opacity: star.opacity }
                    : { opacity: [star.opacity * 0.5, star.opacity, star.opacity * 0.6] }
                }
                transition={{
                  duration: 2.5 + (i % 5) * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.12,
                }}
                aria-hidden
              />
            ))}

            <motion.div
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0, scale: 1.08 }}
              whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.85, ease, delay: 0.05 }}
            >
              <Image
                src={visuals.founderPortrait}
                alt="Parshya Bora, founder of Skill Axom"
                fill
                priority
                className="h-full w-full object-cover object-[center_12%] sm:object-[center_10%] md:object-[center_8%] [mask-image:radial-gradient(ellipse_100%_88%_at_50%_38%,#000_35%,transparent_88%)]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_35%,#0b1424_100%)] md:bg-[radial-gradient(ellipse_90%_90%_at_45%_50%,transparent_42%,#0b1424_100%)]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#0b1424] to-transparent md:w-1/3"
                aria-hidden
              />
            </motion.div>
          </div>

          <div className="relative flex flex-col justify-center px-6 py-8 md:px-10 md:py-12 lg:px-12">
            <motion.div
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={reduce ? undefined : contentVariants}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 backdrop-blur-sm"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3b82f6] text-white">
                <Sparkles className="h-3 w-3" strokeWidth={2.25} aria-hidden />
              </span>
              <span className="text-[11px] font-medium tracking-wide text-rice/95 md:text-xs">
                {founderCopy.badge}
              </span>
            </motion.div>

            <motion.h2
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={reduce ? undefined : contentVariants}
              className="mt-5 font-display text-[1.65rem] font-semibold leading-[1.15] tracking-tight text-rice md:text-[2.15rem] lg:text-[2.35rem]"
            >
              {founderCopy.title}
            </motion.h2>

            <motion.p
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={reduce ? undefined : contentVariants}
              className="mt-5 text-sm leading-relaxed text-ink/85 md:text-[15px]"
            >
              {founderCopy.p1}
            </motion.p>
            <motion.p
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={reduce ? undefined : contentVariants}
              className="mt-4 text-sm leading-relaxed text-ink/85 md:text-[15px]"
            >
              {founderCopy.p2}
            </motion.p>

            <motion.div
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={reduce ? undefined : contentVariants}
              className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 min-[400px]:grid-cols-3 sm:gap-4 md:gap-6"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease, delay: 0.45 + i * 0.07 }}
                >
                  <p className="font-display text-xl tracking-tight text-rice sm:text-2xl md:text-[2rem]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[10px] leading-snug text-ink/75 sm:text-[11px] md:text-xs">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              custom={5}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={reduce ? undefined : contentVariants}
              className="mt-8 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
                  Worked with
                </p>
                <p className="mt-2 text-sm text-rice/90 md:text-[15px]">Nykaa · OnePlus · Avalara</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
                  Backed by
                </p>
                <p className="mt-2 text-sm text-rice/90 md:text-[15px]">Antler · 1337 Ventures</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.article>
    </section>
  );
}