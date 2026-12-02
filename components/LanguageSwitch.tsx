"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

export function LanguageSwitch() {
  const locale = useLocale();
  const t = useTranslations("lang");
  const pathname = usePathname();
  const other = locale === "en" ? "as" : "en";
  const switched = pathname.replace(`/${locale}`, `/${other}`);

  return (
    <Link
      href={switched}
      className="rounded-full border border-border bg-white/5 px-3 py-1.5 text-xs font-medium text-ink hover:border-tea/40 hover:text-rice"
      hrefLang={other}
    >
      {locale === "en" ? t("switch") : t("switchToEn")}
    </Link>
  );
}