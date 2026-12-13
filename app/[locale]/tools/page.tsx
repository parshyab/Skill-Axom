import { setRequestLocale } from "next-intl/server";
import { ToolCard } from "@/components/ToolCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageShell } from "@/components/PageShell";
import { getTools } from "@/lib/content";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "tools", "/tools");
}

export default async function ToolsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tools = getTools();

  return (
    <PageShell>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "AI tools", path: "/tools" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "AI tools" }]} />
      <h1 className="page-title text-tea">
        কোন কামত কোন AI? (Which AI for which job?)
      </h1>
      <p className="prose-width mt-4">
        A short, honest list of AI tools that work for beginners, with what each is best at, whether
        it&apos;s free, and a one-minute setup guide.
      </p>

      <div className="mt-8 space-y-3 md:hidden">
        {tools.map((tool) => (
          <div key={tool.slug} className="glass-card p-4">
            <p className="font-medium text-rice">{tool.name}</p>
            <p className="mt-1 text-sm text-ink/80">
              <span className="text-ink/60">Best for: </span>
              {tool.bestFor.en}
            </p>
            <p className="mt-2 text-sm text-ink/80">
              Free to start:{" "}
              <span className="font-medium text-rice">{tool.freeToStart ? "Yes" : "No"}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 hidden md:block">
        <div className="nouva-card overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="p-3 text-left text-rice">Tool</th>
                <th className="p-3 text-left text-rice">Best for</th>
                <th className="p-3 text-left text-rice">Free to start?</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((tool) => (
                <tr key={tool.slug} className="border-b border-border">
                  <td className="p-3 font-medium text-rice">{tool.name}</td>
                  <td className="p-3 text-ink/85">{tool.bestFor.en}</td>
                  <td className="p-3 text-ink/85">{tool.freeToStart ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} locale={locale} {...tool} />
        ))}
      </div>
      <p className="mt-8 text-sm text-ink/70">We update this list every month as tools change.</p>
    </PageShell>
  );
}