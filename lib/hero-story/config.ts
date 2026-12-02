/** Logical frame — matches render.py 1920×1080 space */

export const REF_W = 1920;
export const REF_H = 1080;
export const LOOP_MS = 24_000;

export type StoryCard = {
  x: number;
  y: number;
  icon: string;
  label: string;
  value: string;
  assamese?: boolean;
};

export type StoryShot = {
  id: number;
  image: string;
  startMs: number;
  endMs: number;
  phone: { x: number; y: number };
  zoom: [number, number];
  drift: [number, number];
  stepLabel: string;
  headline: string;
  subtitle: string;
  cards: StoryCard[];
  finale?: boolean;
};

export const HERO_SHOTS: StoryShot[] = [
  {
    id: 1,
    image: "/hero/shot1-close.jpg",
    startMs: 0,
    endMs: 5000,
    phone: { x: 1170, y: 690 },
    zoom: [1, 1.08],
    drift: [-18, -6],
    stepLabel: "Step 01",
    headline: "Ask in Assamese.",
    subtitle:
      "Type or speak your question in your own language, and AI answers the same way.",
    cards: [
      { x: 1520, y: 330, icon: "?", label: "You asked", value: "এই চিঠিখন লিখি দিয়া", assamese: true },
      { x: 1560, y: 560, icon: "✓", label: "AI replied", value: "অসমীয়াত উত্তৰ সাজু", assamese: true },
      { x: 1420, y: 800, icon: "✎", label: "Saved", value: "Added to your notes" },
    ],
  },
  {
    id: 2,
    image: "/hero/shot2-profile.jpg",
    startMs: 6000,
    endMs: 10_500,
    phone: { x: 1050, y: 600 },
    zoom: [1.04, 1.12],
    drift: [14, -8],
    stepLabel: "Step 02",
    headline: "Learn by doing.",
    subtitle: "Short lessons in Assamese. Try every prompt on your own phone as you go.",
    cards: [
      { x: 560, y: 330, icon: "▶", label: "Lesson 3", value: "Prompts for exam notes" },
      { x: 600, y: 560, icon: "≡", label: "Progress", value: "60%" },
      { x: 1350, y: 760, icon: "★", label: "Streak", value: "7 days in a row" },
    ],
  },
  {
    id: 3,
    image: "/hero/shot3-railing.jpg",
    startMs: 11_500,
    endMs: 16_000,
    phone: { x: 1080, y: 532 },
    zoom: [1.02, 1.1],
    drift: [-16, 4],
    stepLabel: "Step 03",
    headline: "Use it every day.",
    subtitle: "Study plans, CVs, WhatsApp replies. Real work, done faster, in your language.",
    cards: [
      { x: 600, y: 260, icon: "✓", label: "Study plan", value: "Week 1 is ready" },
      { x: 560, y: 480, icon: "✉", label: "WhatsApp reply", value: "ধন্যবাদ, কাইলৈ লগ পাম", assamese: true },
      { x: 1420, y: 780, icon: "✎", label: "CV draft", value: "2 pages, ready to send" },
    ],
  },
  {
    id: 4,
    image: "/hero/shot4-wide.jpg",
    startMs: 17_000,
    endMs: 24_000,
    phone: { x: 1250, y: 570 },
    zoom: [1, 1.3],
    drift: [260, 40],
    stepLabel: "Step 04",
    headline: "Grow with AI.",
    subtitle: "A few minutes a day is all it takes to go from beginner to confident.",
    cards: [],
    finale: true,
  },
];

export const TRANSITION_MS = 1000;

export function shotAtTime(ms: number): {
  kind: "shot" | "transition";
  shotIndex: number;
  shotLocalMs: number;
  transitionT: number;
  from?: number;
  to?: number;
} {
  const t = ((ms % LOOP_MS) + LOOP_MS) % LOOP_MS;

  for (let i = 0; i < HERO_SHOTS.length; i++) {
    const shot = HERO_SHOTS[i];
    if (t >= shot.startMs && t < shot.endMs) {
      return { kind: "shot", shotIndex: i, shotLocalMs: t - shot.startMs, transitionT: 0 };
    }
    const transStart = shot.endMs;
    const transEnd = transStart + TRANSITION_MS;
    if (t >= transStart && t < transEnd && i < HERO_SHOTS.length - 1) {
      return {
        kind: "transition",
        shotIndex: i,
        shotLocalMs: 0,
        transitionT: (t - transStart) / TRANSITION_MS,
        from: i,
        to: i + 1,
      };
    }
  }
  return { kind: "shot", shotIndex: 0, shotLocalMs: 0, transitionT: 0 };
}

export function jumpToShot(ms: number, shotIndex: number): number {
  const shot = HERO_SHOTS[shotIndex];
  if (!shot) return ms;
  const loop = Math.floor(ms / LOOP_MS) * LOOP_MS;
  return loop + shot.startMs;
}

/** Active step for UI sync (video or canvas timeline). */
export function activeShotIndexAtMs(ms: number): number {
  const phase = shotAtTime(ms);
  if (phase.kind === "transition" && phase.from !== undefined && phase.to !== undefined) {
    return phase.transitionT > 0.45 ? phase.to : phase.from;
  }
  return phase.shotIndex;
}

export function shotStartSec(shotIndex: number): number {
  const shot = HERO_SHOTS[shotIndex];
  return shot ? shot.startMs / 1000 : 0;
}