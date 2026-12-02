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
    <header className="nav-glass fixed top-0 z-50 w-full">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 px-5 py-3 md:px-8 md:py-3.5">
        <Link href={`/${locale}`} className="flex items-center gap-2.5 text-rice drop-shadow-sm">
          <Image src="/logo.png" alt="Skill Axom" width={28} height={28} className="rounded-md invert" />
          <span className="font-display text-sm font-medium tracking-tight md:text-base">Skill Axom</span>
        </Link>
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            className="nav-glass-panel rounded-xl p-2 text-rice"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
        <nav
          className="nav-glass-panel hidden items-center gap-1 rounded-2xl px-2 py-1.5 md:flex"
          aria-label="Main"
        >
          {flatLinks.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              className="rounded-xl px-3 py-2 text-[13px] text-rice/85 transition-colors hover:bg-white/10 hover:text-rice"
            >
              {t(item.key)}
            </Link>
          ))}
          <Link
            href={`/${locale}/contact`}
            className="rounded-xl px-3 py-2 text-[13px] text-rice/85 transition-colors hover:bg-white/10 hover:text-rice"
          >
            {t("contact")}
          </Link>
          <span className="mx-1 h-5 w-px bg-white/12" aria-hidden />
          <LanguageSwitch />
          <ButtonLink href={`/${locale}/start`} variant="primary" className="ml-1 px-4 py-2 text-[13px]">
            {t("startHere")}
          </ButtonLink>
        </nav>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="nav-glass-panel fixed inset-x-3 top-[calc(3.25rem+6px)] z-40 max-h-[calc(100dvh-4.5rem)] overflow-y-auto rounded-2xl px-5 py-6 shadow-2xl md:hidden"
          aria-label="Mobile"
        >
          {groupKeys.map((group) => (
            <div key={group} className="mb-8">
              <p className="eyebrow text-ink/80">{t(group)}</p>
              <ul className="mt-3 space-y-1">
                {navGroups[group].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`/${locale}${item.href}`}
                      className="block rounded-xl px-2 py-2.5 font-display text-lg text-rice transition-colors hover:bg-white/8"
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
      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] md:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </header>
  );
}