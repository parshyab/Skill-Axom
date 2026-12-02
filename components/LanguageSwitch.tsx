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
      className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-rice/85 backdrop-blur-sm hover:border-white/25 hover:text-rice"
      hrefLang={other}
    >
      {locale === "en" ? t("switch") : t("switchToEn")}
    </Link>
  );
}