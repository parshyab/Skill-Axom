import { setRequestLocale } from "next-intl/server";
import { DownloadCard } from "@/components/DownloadCard";
import { PageFrame } from "@/components/PageFrame";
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
    <>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Free downloads", path: "/downloads" },
        ]}
      />
      <PageFrame
        locale={locale}
        title={
          locale === "as"
            ? "বিনামূলীয়া, এতিয়াই ডাউনলোড কৰক।"
            : "Free guides. Download now."
        }
        description={
          locale === "as"
            ? "AI শিকিবলৈ আৰম্ভ কৰিবলৈ PDF গাইড, prompt কাৰ্ড আৰু safety চেকলিষ্ট।"
            : "PDF guides, prompt packs and a safety checklist to start learning AI on your phone."
        }
        image={visuals.downloadsPdfs}
        imageAlt="Flat-lay of Skill Axom PDF guides and prompt packs"
        breadcrumbs={[{ label: "Home", href: "" }, { label: "Free downloads" }]}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {items.map((item) => (
            <DownloadCard
              key={item.id}
              id={item.id}
              locale={locale}
              title={t(item.title, locale)}
              description={t(item.description, locale)}
              file={item.file}
            />
          ))}
        </div>
        <p className="mt-10 max-w-2xl rounded-[16px] border border-border bg-surface-2/60 px-5 py-4 text-sm leading-relaxed text-ink">
          {locale === "as"
            ? "ডাউনলোডৰ বাবে নাম আৰু WhatsApp নম্বৰ দিয়ক। স্পাম নকৰোঁ — সপ্তাহত এবাৰ উপযোগী মেচেজ।"
            : "Enter your name and WhatsApp to unlock the PDF. No spam — at most one useful message a week."}
        </p>
      </PageFrame>
    </>
  );
}