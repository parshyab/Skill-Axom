import Image from "next/image";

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
    <section className="relative -mx-4 mb-12 overflow-hidden rounded-2xl border border-border md:-mx-0 md:rounded-3xl">
      <div className="relative min-h-[220px] md:min-h-[280px]">
        <Image src={imageSrc} alt={imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 1152px" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/40" />
        <div className="relative z-10 flex h-full min-h-[220px] flex-col justify-end p-6 md:min-h-[280px] md:p-10">
          <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-rice md:text-4xl">{title}</h1>
          {description ? (
            <p className="mt-3 max-w-xl text-base text-ink/80 md:text-lg">{description}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}