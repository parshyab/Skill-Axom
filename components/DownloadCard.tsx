"use client";

import { useTranslations } from "next-intl";
import { DownloadGate } from "./DownloadGate";

export function DownloadCard({
  title,
  description,
  file,
  locale,
}: {
  title: string;
  description: string;
  file: string;
  locale: "en" | "as";
}) {
  const t = useTranslations("common");
  return (
    <div className="rounded-2xl border border-mist bg-white p-6">
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-ink/80">{description}</p>
      <DownloadGate
        locale={locale}
        file={file}
        triggerLabel={t("getItFree")}
        className="mt-4"
      />
    </div>
  );
}