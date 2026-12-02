import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { DownloadCard } from "@/components/DownloadCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getDownloads, t } from "@/lib/content";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { visuals } from "@/lib/visuals";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "downloads", "/downloads");
}

export default async function DownloadsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const items = getDownloads();

  return (
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Free downloads", path: "/downloads" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Free downloads" }]} />
      <h1 className="text-3xl font-bold text-tea">
        বিনামূলীয়া, এতিয়াই ডাউনলোড কৰক। (Free. Download now.)
      </h1>
      <div className="relative mt-8 aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-[20px] border border-border">
        <Image
          src={visuals.downloadsPdfs}
          alt="AI starter guide, student prompt cards, and office prompt pack PDFs"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 672px"
          priority
        />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <DownloadCard
            key={item.id}
            locale={locale}
            title={t(item.title, locale)}
            description={t(item.description, locale)}
            file={item.file}
          />
        ))}
      </div>
      <p className="mt-8 text-sm text-ink/80">
        Enter your name and WhatsApp number and we&apos;ll send it there. No spam, one useful message
        a week.
      </p>
    </div>
  );
}