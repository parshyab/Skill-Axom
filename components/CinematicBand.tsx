import Image from "next/image";
import { Reveal } from "./motion/Reveal";

export function CinematicBand({
  src,
  alt,
  heightClass = "h-[min(56vw,440px)]",
  imageClassName = "object-cover object-center",
  scrim = "default",
  children,
}: {
  src: string;
  alt: string;
  heightClass?: string;
  imageClassName?: string;
  /** `community` — left-weighted scrim for the illustrated ultra-wide art */
  scrim?: "default" | "community";
  children?: React.ReactNode;
}) {
  return (
    <section className={`relative w-full overflow-hidden ${heightClass}`}>
      <Image src={src} alt={alt} fill className={imageClassName} sizes="100vw" />
      {scrim === "community" ? (
        <div className="hero-scrim absolute inset-0" aria-hidden />
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-surface/60"
          aria-hidden
        />
      )}
      {children ? (
        <div className="relative z-10 flex h-full items-end pb-10 md:items-center md:pb-0">
          <Reveal className="section-pad w-full py-0 md:flex md:justify-start">{children}</Reveal>
        </div>
      ) : null}
    </section>
  );
}