import { Breadcrumbs } from "./Breadcrumbs";
import { PageShell } from "./PageShell";
import { BreadcrumbJsonLd } from "@/lib/json-ld";
import type { Locale } from "@/lib/site";

const privacyHeadings = [
  "Data we collect (name, phone, email via forms)",
  "WhatsApp communication",
  "Payments (Razorpay)",
  "Refunds",
  "Course access",
  "Contact",
];

export function LegalDraft({
  locale,
  title,
  breadcrumb,
  path,
  headings,
}: {
  locale: Locale;
  title: string;
  breadcrumb: string;
  path: string;
  headings: string[];
}) {
  return (
    <PageShell>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: breadcrumb, path },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: breadcrumb }]} />
      <h1 className="page-title text-tea">{title}</h1>
      <p className="mt-4 rounded-xl border border-muga bg-muga/20 px-4 py-3 text-sm font-semibold text-ink">
        Draft – pending legal review
      </p>
      <ul className="prose-width mt-8 max-w-none space-y-6">
        {headings.map((heading) => (
          <li key={heading}>
            <h2 className="text-balance text-lg font-semibold text-tea sm:text-xl">{heading}</h2>
            <p className="mt-2 text-ink/70">Pending legal review.</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function privacyHeadingsList() {
  return privacyHeadings;
}