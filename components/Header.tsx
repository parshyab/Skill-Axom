"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  return (
    <header className="nav-glass fixed top-0 z-50 w-full pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 px-4 py-3 sm:px-5 md:px-8 md:py-3.5">
        <Link href={`/${locale}`} className="flex min-w-0 items-center gap-2.5 text-rice drop-shadow-sm">
          <Image src="/logo.png" alt="Skill Axom" width={28} height={28} className="shrink-0 rounded-md invert" />
          <span className="truncate font-display text-sm font-medium tracking-tight md:text-base">Skill Axom</span>
        </Link>
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            className="nav-glass-panel rounded-xl p-2 text-rice"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="icon-inline h-5 w-5" aria-hidden /> : <Menu className="icon-inline h-5 w-5" aria-hidden />}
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
        <>
          <button
            type="button"
            className="fixed inset-0 z-[55] bg-black/50 backdrop-blur-[2px] md:hidden"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <nav
            id="mobile-nav"
            className="nav-glass-panel fixed inset-x-3 top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-[60] max-h-[min(85dvh,calc(100dvh-5rem))] overflow-y-auto overscroll-contain rounded-2xl px-4 py-5 shadow-2xl sm:inset-x-4 sm:px-5 sm:py-6 md:hidden"
            aria-label="Mobile"
          >
            <p className="eyebrow text-rice/45">{t("learn")}</p>
            <ul className="mt-2 space-y-0.5">
              {flatLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${locale}${item.href}`}
                    className="block rounded-xl px-2 py-2.5 font-display text-base text-rice transition-colors hover:bg-white/8 sm:text-lg"
                    onClick={() => setOpen(false)}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="block rounded-xl px-2 py-2.5 font-display text-base text-rice transition-colors hover:bg-white/8 sm:text-lg"
                  onClick={() => setOpen(false)}
                >
                  {t("contact")}
                </Link>
              </li>
            </ul>
            {groupKeys.map((group) => (
              <div key={group} className="mt-6 border-t border-white/10 pt-6">
                <p className="eyebrow text-rice/45">{t(group)}</p>
                <ul className="mt-2 space-y-0.5">
                  {navGroups[group].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={`/${locale}${item.href}`}
                        className="block rounded-xl px-2 py-2 text-sm text-rice/90 transition-colors hover:bg-white/8 sm:py-2.5 sm:text-base"
                        onClick={() => setOpen(false)}
                      >
                        {t(item.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ButtonLink href={`/${locale}/start`} className="mt-6 w-full">
              {t("startHere")}
            </ButtonLink>
          </nav>
        </>
      ) : null}
    </header>
  );
}