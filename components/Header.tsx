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

const flatLinks = [
  { href: "/start", key: "startHere" as const },
  { href: "/courses", key: "courses" as const },
  { href: "/prompts", key: "prompts" as const },
  { href: "/faq", key: "faq" as const },
] as const;

const groupKeys = ["learn", "useAi", "resources", "company"] as const;

export function Header({ locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-surface/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 px-5 py-4 md:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2.5 text-rice">
          <Image src="/logo.png" alt="Skill Axom" width={28} height={28} className="rounded-md invert" />
          <span className="font-display text-sm font-medium tracking-tight md:text-base">Skill Axom</span>
        </Link>
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            className="rounded-xl border border-white/15 p-2 text-rice"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {flatLinks.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              className="text-[13px] text-rice/75 transition-colors hover:text-rice"
            >
              {t(item.key)}
            </Link>
          ))}
          <Link
            href={`/${locale}/contact`}
            className="text-[13px] text-rice/75 transition-colors hover:text-rice"
          >
            {t("contact")}
          </Link>
          <LanguageSwitch />
          <ButtonLink href={`/${locale}/start`} variant="primary" className="px-4 py-2">
            {t("startHere")}
          </ButtonLink>
        </nav>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="fixed inset-0 top-[65px] z-40 overflow-y-auto bg-surface px-5 py-6 md:hidden"
          aria-label="Mobile"
        >
          {groupKeys.map((group) => (
            <div key={group} className="mb-8">
              <p className="eyebrow text-ink/80">{t(group)}</p>
              <ul className="mt-3 space-y-2">
                {navGroups[group].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`/${locale}${item.href}`}
                      className="block py-2 font-display text-lg text-rice"
                      onClick={() => setOpen(false)}
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ButtonLink href={`/${locale}/start`} className="w-full">
            {t("startHere")}
          </ButtonLink>
        </nav>
      ) : null}
    </header>
  );
}