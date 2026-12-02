import Image from "next/image";

export function CinematicBand({
  src,
  alt,
  heightClass = "h-[min(56vw,420px)]",
  children,
}: {
  src: string;
  alt: string;
  heightClass?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={`relative w-full overflow-hidden ${heightClass}`}>
      <Image src={src} alt={alt} fill className="object-cover" priority={false} sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-transparent to-surface/30" />
      {children ? (
        <div className="relative z-10 flex h-full items-end pb-10 md:items-center md:pb-0">
          <div className="section-pad w-full py-0">{children}</div>
        </div>
      ) : null}
    </section>
  );
}