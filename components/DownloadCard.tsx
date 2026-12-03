"use client";

import { BookOpen, Briefcase, Download, GraduationCap, ShieldCheck, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { DownloadGate } from "./DownloadGate";

const iconById: Record<string, LucideIcon> = {
  "starter-guide": BookOpen,
  "student-prompts": GraduationCap,
  "office-pack": Briefcase,
  "safety-checklist": ShieldCheck,
};

export function DownloadCard({
  id,
  title,
  description,
  file,
  locale,
}: {
  id: string;
  title: string;
  description: string;
  file: string;
  locale: "en" | "as";
}) {
  const t = useTranslations("common");
  const Icon = iconById[id] ?? Download;

  return (
    <article className="nouva-card group flex h-full flex-col p-6 transition-colors hover:border-white/14 md:p-7">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-tea transition-colors group-hover:border-tea/30 group-hover:bg-tea/10">
          <Icon className="icon-inline h-6 w-6" aria-hidden />
        </span>
        <span className="rounded-full border border-border bg-surface-3 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-ink">
          PDF
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl font-normal tracking-tight text-rice">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink md:text-[15px]">{description}</p>
      <DownloadGate
        locale={locale}
        file={file}
        triggerLabel={t("getItFree")}
        className="mt-6 w-full sm:w-auto"
      />
    </article>
  );
}