import Image from "next/image";
import { visuals } from "@/lib/visuals";

export function HeroCinematicStrip() {
  return (
    <section
      className="relative w-full overflow-hidden border-b border-border"
      aria-label="Learning on the Brahmaputra — Skill Axom"
    >
      <div className="relative aspect-video max-h-[min(75vh,720px)] min-h-[200px] w-full sm:min-h-[240px] md:min-h-[280px]">
        <Image
          src={visuals.heroCinematicFerry}
          alt="A student learning on her phone on a ferry at sunset"
          fill
          priority
          className="object-cover object-[62%_center] sm:object-[58%_center]"
          sizes="100vw"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/15 to-surface/40"
          aria-hidden
        />
      </div>
    </section>
  );
}