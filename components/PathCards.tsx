import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap, Heart, Store } from "lucide-react";
import paths from "@/content/paths.json";
import { t, type LocalizedString } from "@/lib/content-types";
import { Reveal } from "./motion/Reveal";
import type { Locale } from "@/lib/site";

const icons = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  store: Store,
  heart: Heart,
} as const;

type PathItem = {
  id: string;
  number: string;
  image: string;
  icon: keyof typeof icons;
  title: LocalizedString;
  description: LocalizedString;
  cta: LocalizedString;
  highlight: boolean;
};

export function PathCards({
  locale,
  heading,
  subheading,
}: {
  locale: Locale;
  heading: string;
  subheading?: string;
}) {
  const items = paths as PathItem[];

  return (
    <section className="section-pad">
      <Reveal>
        <h2 className="text-center font-display text-3xl font-normal tracking-tight text-rice md:text-5xl">
          {heading}
        </h2>
        {subheading ? (
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-ink/70 md:text-base">
            {subheading}
          </p>
        ) : null}
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {items.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <Reveal key={item.id} delay={index * 0.06}>
              <article
                className={`group overflow-hidden rounded-[20px] border bg-surface-2 transition-shadow ${
                  item.highlight
                    ? "border-[#e8767a]/40 shadow-[0_0_0_1px_rgba(232,118,122,0.15),0_12px_40px_rgba(232,118,122,0.12)]"
                    : "border-border hover:border-white/15"
                }`}
              >
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#0a0f16]">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-contain object-center p-1 transition-transform duration-500 group-hover:scale-[1.01]"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface-2 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-lg bg-black/40 px-2 py-1 font-display text-sm text-rice/90 backdrop-blur-sm">
                    {item.number}
                  </span>
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8767a]/15 text-[#e8767a]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-rice md:text-xl">
                    {t(item.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{t(item.description, locale)}</p>
                  <Link
                    href={`/${locale}/start#${item.id}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#e8767a] transition-colors hover:text-[#f09093]"
                  >
                    {t(item.cta, locale)}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}