/** Public wa.me number — must match on server and client (use NEXT_PUBLIC_* in .env). */
const DEFAULT_WHATSAPP_NUMBER = "919217785074";

export const site = {
  name: "Skill Axom",
  domain: "skillaxom.in",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://skillaxom.in",
  whatsapp:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ??
    process.env.WHATSAPP_NUMBER ??
    DEFAULT_WHATSAPP_NUMBER,
  contactEmail: process.env.CONTACT_EMAIL ?? "hello@skillaxom.in",
  careersEmail: process.env.CAREERS_EMAIL ?? "careers@skillaxom.in",
  pressEmail: process.env.PRESS_EMAIL ?? "press@skillaxom.in",
  social: {
    instagram:
      process.env.INSTAGRAM_URL ??
      "https://www.instagram.com/skillassam?jplx=OGhhdDU2eGZiam5i&utm_source=qr",
    youtube: process.env.YOUTUBE_URL ?? "",
    facebook: process.env.FACEBOOK_URL ?? "",
    instagramHandle: "@skillassam",
  },
  razorpay: {
    aiBasics: process.env.RZP_LINK_AI_BASICS ?? "",
    aiAtWork: process.env.RZP_LINK_AI_AT_WORK ?? "",
    yearlyLearner: process.env.RZP_LINK_YEARLY_LEARNER ?? "",
    yearlyPro: process.env.RZP_LINK_YEARLY_PRO ?? "",
  },
  founder: {
    name: "Parshya Bora",
  },
} as const;

export type Locale = "en" | "as";

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function whatsappUrl(locale: Locale, text?: string): string {
  const defaultEn = "Hi Skill Axom, I want to learn AI";
  const defaultAs = "নমস্কাৰ Skill Axom, মই AI শিকিব বিচাৰিছোঁ";
  const message = text ?? (locale === "as" ? defaultAs : defaultEn);
  const number = site.whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}