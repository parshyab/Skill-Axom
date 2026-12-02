import Image from "next/image";
import { visuals } from "@/lib/visuals";

export function FounderSpotlight({ locale }: { locale: "en" | "as" }) {
  const quote =
    locale === "as"
      ? "আমি AI প্ৰডাক্ট বনাই আহিছো — এতিয়া অসমীয়াত শিকোৱাৰ কাম।"
      : "I build AI products for companies — now I teach the same tools in Assamese, from zero.";

  return (
    <section className="py-12 md:py-20">
      <p className="eyebrow">Our founder</p>
      <div className="mt-6 grid gap-8 md:grid-cols-[240px_1fr] md:items-start">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[240px] overflow-hidden rounded-2xl border border-border">
          <Image
            src={visuals.founderPortrait}
            alt="Parshya Bora, founder of Skill Axom"
            fill
            className="object-cover object-top"
            sizes="240px"
          />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-rice">Parshya Bora</h2>
          <p className="mt-2 text-sm text-tea">Founder · Skill Axom</p>
          <p className="mt-4 text-ink/80">{quote}</p>
          <p className="mt-4 text-ink/75">
            IIT graduate in Computer Science (minor in Human–Computer Interaction) with over 9 years
            building technology products — including AI work for Nykaa, OnePlus, Wubble AI and
            Avalara. Founded Curiosify (150+ institutions; Antler and 1337 Ventures; acquired).
          </p>
        </div>
      </div>
    </section>
  );
}