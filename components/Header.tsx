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

  const flatLinks = [
    { href: "/start", key: "startHere" as const },
    { href: "/courses", key: "courses" as const },
    { href: "/prompts", key: "prompts" as const },
    { href: "/tools", key: "tools" as const },
    { href: "/faq", key: "faq" as const },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-semibold text-rice">
          <Image src="/logo.png" alt="Skill Axom" width={32} height={32} className="rounded-md" />
          <span>Skill Axom</span>
        </Link>
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            className="rounded-full border border-border p-2 text-rice"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {flatLinks.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              className="text-sm text-ink/80 transition-colors hover:text-rice"
            >
              {t(item.key)}
            </Link>
          ))}
          <LanguageSwitch />
          <ButtonLink href={`/${locale}/start`} className="px-5 py-2.5 text-sm">
            {t("startHere")}
          </ButtonLink>
        </nav>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="fixed inset-0 top-[65px] z-40 overflow-y-auto bg-surface px-4 py-6 md:hidden"
          aria-label="Mobile"
        >
          {groupKeys.map((group) => (
            <div key={group} className="mb-8">
              <p className="eyebrow">{t(group)}</p>
              <ul className="mt-3 space-y-2">
                {navGroups[group].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`/${locale}${item.href}`}
                      className="block py-2 text-lg text-rice"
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