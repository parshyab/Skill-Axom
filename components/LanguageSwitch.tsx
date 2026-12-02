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
      className="rounded-lg border border-mist bg-white px-3 py-1.5 text-sm font-medium text-tea hover:border-tea"
      hrefLang={other}
    >
      {locale === "en" ? t("switch") : t("switchToEn")}
    </Link>
  );
}