"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { navGroups } from "@/lib/navigation";
import type { Locale } from "@/lib/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { ButtonLink } from "./ui/Button";

const groupKeys = ["learn", "useAi", "resources", "company"] as const;

export function Header({ locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-mist bg-rice/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-bold text-tea">
          <Image src="/logo.png" alt="Skill Axom" width={36} height={36} className="rounded-lg" />
          <span>Skill Axom</span>
        </Link>
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch />
          <ButtonLink href={`/${locale}/start`} className="px-3 py-2 text-sm">
            {t("startHere")}
          </ButtonLink>
          <button
            type="button"
            className="rounded-lg border border-mist p-2"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {groupKeys.map((group) => (
            <div key={group} className="group relative">
              <span className="cursor-default text-sm font-semibold text-tea">
                {t(group)}
              </span>
              <div className="invisible absolute left-0 top-full z-10 min-w-[12rem] rounded-xl border border-mist bg-white p-2 opacity-0 shadow-lg transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {navGroups[group].map((item) => (
                  <Link
                    key={item.href}
                    href={`/${locale}${item.href}`}
                    className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-rice"
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <LanguageSwitch />
          <ButtonLink href={`/${locale}/start`}>{t("startHere")}</ButtonLink>
        </nav>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="fixed inset-0 top-[57px] z-40 overflow-y-auto bg-rice px-4 py-6 md:hidden"
          aria-label="Mobile"
        >
          {groupKeys.map((group) => (
            <div key={group} className="mb-6">
              <p className="text-sm font-bold uppercase tracking-wide text-tea/70">
                {t(group)}
              </p>
              <ul className="mt-2 space-y-1">
                {navGroups[group].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`/${locale}${item.href}`}
                      className="block rounded-lg px-2 py-2 text-lg font-medium text-ink"
                      onClick={() => setOpen(false)}
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      ) : null}
    </header>
  );
}