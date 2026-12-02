import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getNewsPosts, t } from "@/lib/content";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "news", "/news");
}

export default async function NewsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const posts = getNewsPosts();

  return (
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "AI news", path: "/news" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "AI news" }]} />
      <h1 className="text-3xl font-bold text-tea">AI-ৰ খবৰ, সহজ ভাষাত। (AI news, made simple.)</h1>
      <p className="mt-4 text-lg text-ink/85">
        Every week, the AI updates that matter to students and working people, and what they mean for
        you, in two minutes.
      </p>
      <ul className="mt-8 space-y-4">
        {posts.map((post) => (
          <li key={post.slug} className="rounded-2xl border border-mist bg-white p-5">
            <Link href={`/${locale}/news/${post.slug}`} className="text-lg font-semibold text-tea hover:underline">
              {t(post.title, locale)}
            </Link>
            {post.draft ? (
              <span className="ml-2 rounded bg-mist px-2 py-0.5 text-xs font-medium">Draft</span>
            ) : null}
            <p className="mt-1 text-sm text-ink/60">{post.date}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}