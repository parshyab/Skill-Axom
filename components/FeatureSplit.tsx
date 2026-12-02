import Image from "next/image";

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
      <div className={reverse ? "md:order-2" : ""}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-rice md:text-3xl">{title}</h2>
        <p className="mt-4 text-ink/75">{body}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-border ${reverse ? "md:order-1" : ""}`}
      >
        <Image src={imageSrc} alt={imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
      </div>
    </section>
  );
}