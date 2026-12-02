import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { site, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "press", "/press");
}

export default async function PressPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "Press", path: "/press" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "Press" }]} />
      <h1 className="text-3xl font-bold text-tea">Skill Axom in the news.</h1>
      <p className="mt-4 text-lg italic text-ink/85">
        Skill Axom teaches AI in Assamese to school students and working professionals across Northeast
        India, through short lessons, free prompts and live online classes. It was founded by Parshya
        Bora.
      </p>
      <section className="mt-10">
        <h2 className="text-xl font-bold text-tea">Press kit</h2>
        <div className="mt-4 flex flex-wrap gap-6">
          <div>
            <Image src="/press/logo.png" alt="Skill Axom logo" width={120} height={120} />
            <p className="mt-2 text-sm">Logo</p>
          </div>
          <div>
            <Image
              src="/press/founder-photo.jpg"
              alt="Parshya Bora, founder of Skill Axom"
              width={120}
              height={120}
              className="rounded-xl object-cover"
            />
            <p className="mt-2 text-sm">Founder photo</p>
          </div>
        </div>
        <p className="mt-4">
          Boilerplate above ·{" "}
          <a href={`mailto:${site.pressEmail}`} className="text-tea underline">
            {site.pressEmail}
          </a>
        </p>
      </section>
    </div>
  );
}