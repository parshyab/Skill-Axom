import Image from "next/image";
import { Reveal } from "./motion/Reveal";
import { visuals } from "@/lib/visuals";

export function FounderSpotlight({ locale }: { locale: "en" | "as" }) {
  const quote =
    locale === "as"
      ? "আমি AI প্ৰডাক্ট বনাই আহিছো — এতিয়া অসমীয়াত শিকোৱাৰ কাম।"
      : "I build AI products for companies — now I teach the same tools in Assamese, from zero.";

  return (
    <section className="py-12 md:py-20">
      <Reveal>
        <p className="eyebrow">Our founder</p>
      </Reveal>
      <div className="mt-8 grid gap-8 md:grid-cols-[220px_1fr] md:items-start">
        <Reveal delay={0.05}>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[220px] overflow-hidden rounded-[20px] border border-border">
            <Image
              src={visuals.founderPortrait}
              alt="Parshya Bora, founder of Skill Axom"
              fill
              className="object-cover object-top grayscale"
              sizes="220px"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <h2 className="font-display text-3xl font-normal tracking-tight text-rice">Parshya Bora</h2>
            <p className="mt-2 text-[13px] text-ink">Founder · Skill Axom</p>
            <p className="mt-4 text-rice/85">{quote}</p>
            <p className="mt-4 text-sm text-ink/70">
              IIT graduate in Computer Science (minor in Human–Computer Interaction) with over 9 years
              building technology products — including AI work for Nykaa, OnePlus, Wubble AI and
              Avalara. Founded Curiosify (150+ institutions; Antler and 1337 Ventures; acquired).
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}