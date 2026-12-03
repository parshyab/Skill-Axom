import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/site";

export function Breadcrumbs({
  locale,
  items,
}: {
  locale: Locale;
  items: Array<{ label: string; href?: string }>;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/60">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1">
            {index > 0 && <ChevronRight className="icon-inline h-4 w-4 text-ink/50" aria-hidden />}
            {item.href ? (
              <Link href={`/${locale}${item.href}`} className="hover:text-rice">
                {item.label}
              </Link>
            ) : (
              <span className="text-rice">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}