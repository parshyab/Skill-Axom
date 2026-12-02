import { setRequestLocale } from "next-intl/server";
import { ToolCard } from "@/components/ToolCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: "AI tools", path: "/tools" },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: "AI tools" }]} />
      <h1 className="text-3xl font-bold text-tea">কোন কামত কোন AI? (Which AI for which job?)</h1>
      <p className="mt-4 text-lg text-ink/85">
        A short, honest list of AI tools that work for beginners, with what each is best at, whether
        it&apos;s free, and a one-minute setup guide.
      </p>

      <div className="mt-8 overflow-x-auto md:hidden">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-mist bg-white">
              <th className="p-3 text-left">Tool</th>
              <th className="p-3 text-left">Best for</th>
              <th className="p-3 text-left">Free to start?</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool.slug} className="border-b border-mist">
                <td className="p-3 font-medium">{tool.name}</td>
                <td className="p-3">{tool.bestFor.en}</td>
                <td className="p-3">{tool.freeToStart ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 hidden gap-4 md:grid md:grid-cols-2">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-mist bg-white">
              <th className="p-3 text-left">Tool</th>
              <th className="p-3 text-left">Best for</th>
              <th className="p-3 text-left">Free to start?</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool.slug} className="border-b border-mist bg-white">
                <td className="p-3 font-medium">{tool.name}</td>
                <td className="p-3">{tool.bestFor.en}</td>
                <td className="p-3">{tool.freeToStart ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} locale={locale} {...tool} />
        ))}
      </div>
      <p className="mt-8 text-sm text-ink/70">We update this list every month as tools change.</p>
    </div>
  );
}