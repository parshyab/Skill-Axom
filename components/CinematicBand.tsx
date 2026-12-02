import Image from "next/image";
import { Reveal } from "./motion/Reveal";

export function CinematicBand({
  src,
  alt,
  heightClass = "h-[min(56vw,440px)]",
  children,
}: {
  src: string;
  alt: string;
  heightClass?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={`relative w-full overflow-hidden ${heightClass}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-surface/60" />
      {children ? (
        <div className="relative z-10 flex h-full items-end pb-12 md:items-center md:pb-0">
          <Reveal className="section-pad w-full py-0">{children}</Reveal>
        </div>
      ) : null}
    </section>
  );
}