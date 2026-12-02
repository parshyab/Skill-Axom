"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  HERO_SHOTS,
  LOOP_MS,
  REF_H,
  REF_W,
  jumpToShot,
  shotAtTime,
  type StoryCard,
  type StoryShot,
} from "@/lib/hero-story/config";
import {
  drawBottomGradient,
  drawFilmGrain,
  drawFinaleCurve,
  drawHalftoneDots,
  drawImageShot,
  drawTransition,
  easeInOut,
  lerp,
} from "@/lib/hero-story/canvas";

type HeroStoryProps = {
  startHref: string;
};

function loadImages(): Promise<HTMLImageElement[]> {
  return Promise.all(
    HERO_SHOTS.map(
      (shot) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = shot.image;
        }),
    ),
  );
}

function cardProgress(localMs: number, index: number): number {
  const start = 450 + index * 280;
  if (localMs < start) return 0;
  const t = Math.min(1, (localMs - start) / 520);
  const eased = 1 - Math.pow(1 - t, 3);
  return eased;
}

export function HeroStory({ startHref }: HeroStoryProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const timeRef = useRef(0);
  const runningRef = useRef(true);
  const rafRef = useRef(0);
  const reduce = useReducedMotion();

  const [ui, setUi] = useState({
    shotIndex: 0,
    shotLocalMs: 0,
    inTransition: false,
    ctaSlide: 0,
    headlineOpacity: 1,
  });
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);

  const syncCanvas = useCallback(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
  }, []);

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const images = imagesRef.current;
    if (!canvas || !ctx || images.length !== HERO_SHOTS.length) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const tSec = timeRef.current / 1000;
    const phase = shotAtTime(timeRef.current);
    const reduced = !!reduce;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cw, ch);

    if (phase.kind === "transition" && phase.from !== undefined && phase.to !== undefined) {
      drawTransition(
        ctx,
        images[phase.from],
        images[phase.to],
        cw,
        ch,
        HERO_SHOTS[phase.from],
        HERO_SHOTS[phase.to],
        phase.transitionT,
        tSec,
        reduced,
      );
    } else {
      const shot = HERO_SHOTS[phase.shotIndex];
      const progress = shot.endMs - shot.startMs > 0 ? phase.shotLocalMs / (shot.endMs - shot.startMs) : 0;
      drawImageShot(ctx, images[phase.shotIndex], cw, ch, shot, progress, tSec, reduced);
      if (shot.finale) {
        const extra = ch * 0.12 * easeInOut(progress);
        ctx.save();
        ctx.fillStyle = `rgba(7,8,11,${0.38 * easeInOut(progress)})`;
        ctx.fillRect(0, ch * 0.62, cw, ch * 0.38 + extra);
        ctx.restore();
      }
    }

    drawBottomGradient(ctx, cw, ch);
    drawHalftoneDots(ctx, cw, ch);
    drawFilmGrain(ctx, cw, ch, tSec * 10);

    const shot = HERO_SHOTS[phase.shotIndex];
    const headlineOpacity = phase.kind === "transition" && phase.transitionT < 0.4 ? 1 - phase.transitionT / 0.4 : 1;
    let ctaSlide = 0;
    if (shot.finale && phase.kind === "shot") {
      ctaSlide = drawFinaleCurve(ctx, cw, ch, phase.shotLocalMs).ctaSlide;
    }

    setUi({
      shotIndex: phase.shotIndex,
      shotLocalMs: phase.shotLocalMs,
      inTransition: phase.kind === "transition",
      ctaSlide,
      headlineOpacity,
    });
  }, [reduce]);

  const tick = useCallback(() => {
    if (runningRef.current) {
      timeRef.current += 1000 / 60;
      if (timeRef.current >= LOOP_MS) timeRef.current = 0;
    }
    paint();
    rafRef.current = requestAnimationFrame(tick);
  }, [paint]);

  useEffect(() => {
    let cancelled = false;
    loadImages().then((imgs) => {
      if (cancelled) return;
      imagesRef.current = imgs;
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!ready) return;
    syncCanvas();
    const ro = new ResizeObserver(syncCanvas);
    if (wrapRef.current) ro.observe(wrapRef.current);
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [ready, syncCanvas, tick]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        runningRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        const next = (ui.shotIndex + 1) % HERO_SHOTS.length;
        timeRef.current = jumpToShot(timeRef.current, next);
      }
      if (e.key === "ArrowLeft") {
        const prev = (ui.shotIndex - 1 + HERO_SHOTS.length) % HERO_SHOTS.length;
        timeRef.current = jumpToShot(timeRef.current, prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ui.shotIndex]);

  const shot = HERO_SHOTS[ui.shotIndex];

  return (
    <section className="w-full px-4 pb-2 pt-2 md:px-4" aria-label="Skill Axom story">
      <div
        ref={wrapRef}
        className="relative mx-auto h-[calc(100vh-24px)] max-h-[900px] min-h-[min(100vw,520px)] w-full max-w-[100vw] overflow-hidden rounded-[24px] bg-[#07080b]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden />

        {!ready ? (
          <HeroPoster className="absolute inset-0 bg-[#07080b]" />
        ) : null}

        <HeroStoryOverlay
          shot={shot}
          shotIndex={ui.shotIndex}
          shotLocalMs={ui.shotLocalMs}
          inTransition={ui.inTransition}
          headlineOpacity={ui.headlineOpacity}
          ctaSlide={ui.ctaSlide}
          mobile={mobile}
          startHref={startHref}
          onSelectShot={(i) => {
            timeRef.current = jumpToShot(timeRef.current, i);
          }}
        />
      </div>
    </section>
  );
}

function HeroPoster({ className }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        backgroundImage: "url(/hero-poster.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "60% center",
      }}
    />
  );
}

function HeroStoryOverlay({
  shot,
  shotIndex,
  shotLocalMs,
  inTransition,
  headlineOpacity,
  ctaSlide,
  mobile,
  startHref,
  onSelectShot,
}: {
  shot: StoryShot;
  shotIndex: number;
  shotLocalMs: number;
  inTransition: boolean;
  headlineOpacity: number;
  ctaSlide: number;
  mobile: boolean;
  startHref: string;
  onSelectShot: (i: number) => void;
}) {
  const tSec = shotLocalMs / 1000;
  const hideCards = Boolean(shot.finale) && shotLocalMs >= 4600;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end p-4 pb-6 md:p-8 md:pb-10">
      <CardsLayer
        shot={shot}
        shotLocalMs={shotLocalMs}
        hide={inTransition || hideCards}
        mobile={mobile}
      />

      <div
        className={`pointer-events-auto relative z-20 max-w-2xl ${mobile ? "flex flex-col gap-3" : ""}`}
        style={{ opacity: headlineOpacity }}
      >
        <div className={`flex flex-wrap items-center gap-2 ${mobile ? "order-1" : "mb-4"}`}>
          {HERO_SHOTS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectShot(i)}
              className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
                i === shotIndex
                  ? "border border-white/20 bg-white/16 text-white backdrop-blur-md"
                  : "text-white/35 hover:text-white/60"
              }`}
            >
              {i === shotIndex ? s.stepLabel : String(s.id).padStart(2, "0")}
            </button>
          ))}
        </div>

        <h2
          className="font-[family-name:var(--font-poppins)] text-[clamp(2rem,6vw,4.6rem)] font-light leading-[1.05] tracking-tight text-white"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          <HeadlineWords text={shot.headline} startMs={shotLocalMs} />
        </h2>
        <p
          className="mt-2 max-w-xl text-[15px] text-white/60 md:text-[22px] md:leading-snug"
          style={{
            opacity: shotLocalMs > 400 ? 1 : 0,
            transition: "opacity 0.5s ease",
            fontFamily: "var(--font-poppins), sans-serif",
          }}
        >
          {shot.subtitle}
        </p>
      </div>

      {ctaSlide > 0 ? (
        <FinaleCTA
          slide={ctaSlide}
          startHref={startHref}
          className="pointer-events-auto absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 rounded-b-[24px] border-t border-white/10 bg-[#07080b]/92 px-5 py-4 backdrop-blur-xl md:px-8"
        />
      ) : null}
    </div>
  );
}

function HeadlineWords({ text, startMs }: { text: string; startMs: number }) {
  const words = text.split(/\s+/);
  return (
    <>
      {words.map((word, i) => {
        const delay = i * 80;
        const show = startMs > delay;
        return (
          <span
            key={`${word}-${i}`}
            className="mr-[0.28em] inline-block transition-all duration-500"
            style={{
              opacity: show ? 1 : 0,
              transform: show ? "translateY(0)" : "translateY(50px)",
            }}
          >
            {word}
          </span>
        );
      })}
    </>
  );
}

function CardsLayer({
  shot,
  shotLocalMs,
  hide,
  mobile,
}: {
  shot: StoryShot;
  shotLocalMs: number;
  hide: boolean;
  mobile: boolean;
}) {
  if (hide || shot.cards.length === 0) return null;
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${mobile ? "scale-[0.75] origin-top" : ""}`}
      aria-hidden
    >
      {shot.cards.map((card, i) => (
        <GlassCard key={`${card.label}-${i}`} card={card} progress={cardProgress(shotLocalMs, i)} tSec={shotLocalMs / 1000} />
      ))}
    </div>
  );
}

function GlassCard({
  card,
  progress,
  tSec,
}: {
  card: StoryCard;
  progress: number;
  tSec: number;
}) {
  if (progress <= 0) return null;
  const bob = Math.sin(tSec * (Math.PI * 2) / 4.2) * 7;
  const left = (card.x / REF_W) * 100;
  const top = (card.y / REF_H) * 100;
  const scale = 0.9 + 0.1 * progress;

  return (
    <div
      className="absolute"
      style={{
        left: `${left}%`,
        top: `${top}%`,
        transform: `translate(-50%, calc(-50% + ${(1 - progress) * 40 + bob}px)) scale(${scale})`,
        opacity: progress,
      }}
    >
    <div className="hero-glass-card block min-w-[140px] max-w-[220px] rounded-3xl border-2 border-white/[0.43] bg-white/[0.17] p-3 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-[14px] md:min-w-[180px] md:p-4">
      <span className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-lg text-[#c8102e]">
        {card.icon}
      </span>
      <span
        className="block text-[13px] text-white/75 md:text-[19px]"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {card.label}
      </span>
      <span
        className={`mt-0.5 block text-[15px] font-medium text-white md:text-[26px] ${card.assamese ? "font-assamese text-[16px] md:text-[27px]" : ""}`}
        style={card.assamese ? undefined : { fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {card.value}
      </span>
    </div>
    </div>
  );
}

function FinaleCTA({
  slide,
  startHref,
  className,
}: {
  slide: number;
  startHref: string;
  className?: string;
}) {
  return (
    <CtaBar className={className} style={{ transform: `translateY(${(1 - slide) * 100}%)` }}>
      <p className="text-sm text-white md:text-base" style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
        It&apos;s your time to learn.
      </p>
      <Link
        href={startHref}
        className="shrink-0 rounded-full border border-white/50 px-5 py-2.5 text-sm text-white transition-colors hover:bg-white/10"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        Start learning free
      </Link>
    </CtaBar>
  );
}

function CtaBar({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}