import Image from "next/image";
import { Reveal } from "./motion/Reveal";

export function PageHero({
  title,
  description,
  imageSrc,
  imageAlt,
}: {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <section className="relative -mx-5 mb-12 overflow-hidden md:-mx-8">
      <div className="relative min-h-[240px] md:min-h-[300px]">
        <Image src={imageSrc} alt={imageAlt} fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/50" />
        <Reveal className="relative z-10 flex h-full min-h-[240px] flex-col justify-end px-5 pb-8 md:min-h-[300px] md:px-8 md:pb-10">
          <h1 className="font-display max-w-3xl text-3xl font-normal tracking-[-0.03em] text-rice md:text-5xl md:leading-[1.1]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-sm text-ink md:text-base">{description}</p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}