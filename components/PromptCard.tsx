"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "./ui/Button";
import { trackEvent } from "@/lib/analytics";

export function PromptCard({
  categoryLabel,
  promptText,
  smallPrint,
  categorySlug,
}: {
  categoryLabel: string;
  promptText: string;
  smallPrint: string;
  categorySlug?: string;
}) {
  const t = useTranslations("common");
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(promptText);
    setCopied(true);
    trackEvent("copy_prompt", { category: categorySlug ?? categoryLabel });
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <article className="nouva-card p-6 md:p-8">
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">{categoryLabel}</p>
      <p className="break-anywhere mt-3 font-mono text-sm leading-relaxed text-rice/90 md:text-base">{promptText}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="button" onClick={copy} variant="primary">
          {copied ? t("copied") : t("copyPrompt")}
        </Button>
        <p className="text-[13px] text-ink/65">{smallPrint}</p>
      </div>
    </article>
  );
}