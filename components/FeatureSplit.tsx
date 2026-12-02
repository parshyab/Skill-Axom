import Image from "next/image";
import { Reveal } from "./motion/Reveal";

export function FeatureSplit({
  eyebrow,
  title,
  body,
  imageSrc,
  imageAlt,
  reverse,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="section-pad grid items-center gap-10 md:grid-cols-2 md:gap-14">
      <Reveal className={reverse ? "md:order-2" : ""}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-rice md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-sm text-ink/70 md:text-base">{body}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </Reveal>
      <Reveal
        delay={0.08}
        className={`relative aspect-[4/3] overflow-hidden rounded-[20px] border border-border ${reverse ? "md:order-1" : ""}`}
      >
        <Image src={imageSrc} alt={imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent" />
      </Reveal>
    </section>
  );
}