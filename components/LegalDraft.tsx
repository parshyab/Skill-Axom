import { Breadcrumbs } from "./Breadcrumbs";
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
    <div>
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: "Home", path: "" },
          { name: breadcrumb, path },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: "Home", href: "" }, { label: breadcrumb }]} />
      <h1 className="text-3xl font-bold text-tea">{title}</h1>
      <p className="mt-4 rounded-xl border border-muga bg-muga/20 px-4 py-3 text-sm font-semibold text-ink">
        Draft – pending legal review
      </p>
      <ul className="mt-8 space-y-6">
        {headings.map((heading) => (
          <li key={heading}>
            <h2 className="text-xl font-semibold text-tea">{heading}</h2>
            <p className="mt-2 text-ink/70">Pending legal review.</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function privacyHeadingsList() {
  return privacyHeadings;
}
