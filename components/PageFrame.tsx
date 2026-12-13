import { Breadcrumbs } from "./Breadcrumbs";
import { PageHero } from "./PageHero";
import type { Locale } from "@/lib/site";

export function PageFrame({
  locale,
  title,
  description,
  image,
  imageAlt = "Skill Axom",
  compact,
  breadcrumbs,
  children,
}: {
  locale: Locale;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  /** Text-only header — skips the large hero image band */
  compact?: boolean;
  breadcrumbs: Array<{ label: string; href?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="page-shell mx-auto w-full min-w-0 max-w-[1120px] px-4 pb-16 pt-[calc(4.75rem+env(safe-area-inset-top,0px))] sm:px-5 md:px-8 md:pb-20 md:pt-28">
      <Breadcrumbs locale={locale} items={breadcrumbs} />
      {compact ? (
        <header className="mb-6 md:mb-8">
          <h1 className="font-display text-3xl font-normal tracking-[-0.03em] text-rice md:text-4xl md:leading-tight">
            {title}
          </h1>
          {description ? <p className="mt-2 max-w-2xl text-sm text-ink/75 md:text-base">{description}</p> : null}
        </header>
      ) : (
        <PageHero
          title={title}
          description={description}
          imageSrc={image ?? "/images/cinematic-learning.svg"}
          imageAlt={imageAlt}
        />
      )}
      {children}
    </div>
  );
}