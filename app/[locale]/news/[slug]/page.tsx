import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getNewsPost, getNewsPosts, t } from "@/lib/content";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export function generateStaticParams() {
  return getNewsPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return {};
  return {
    ...pageMetadata(locale, "news", `/news/${slug}`),
    title: `${t(post.title, locale)} – Skill Axom`,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getNewsPost(slug);
  if (!post) notFound();

  return (
    <article>
      <ArticleJsonLd
        locale={locale}
        title={t(post.title, locale)}
        slug={slug}
        date={post.date}
      />
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "AI news", path: "/news" },
          { name: t(post.title, locale), path: `/news/${slug}` },
        ]}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { label: "Home", href: "" },
          { label: "AI news", href: "/news" },
          { label: t(post.title, locale) },
        ]}
      />
      <h1 className="text-3xl font-bold text-tea">{t(post.title, locale)}</h1>
      {post.draft ? (
        <p className="mt-2 text-sm font-medium text-ink/70">Draft post</p>
      ) : null}
      <div className="prose prose-tea mt-8 max-w-none text-ink/90">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}