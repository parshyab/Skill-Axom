import { Breadcrumbs } from "./Breadcrumbs";
import { PageHero } from "./PageHero";
import type { Locale } from "@/lib/site";

export function PageFrame({
  locale,
  title,
  description,
  image,
  imageAlt = "Skill Axom",
  breadcrumbs,
  children,
}: {
  locale: Locale;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pb-20 pt-24 md:px-8 md:pt-28">
      <Breadcrumbs locale={locale} items={breadcrumbs} />
      <PageHero
        title={title}
        description={description}
        imageSrc={image ?? "/images/cinematic-learning.svg"}
        imageAlt={imageAlt}
      />
      {children}
    </div>
  );
}