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
    <article className="glass-card p-6 md:p-8">
      <p className="text-sm font-medium text-tea">{categoryLabel}</p>
      <p className="mt-3 font-mono text-sm leading-relaxed text-ink/90 md:text-base">{promptText}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button type="button" onClick={copy} variant="secondary">
          {copied ? t("copied") : t("copyPrompt")}
        </Button>
        <p className="text-sm text-ink/60">{smallPrint}</p>
      </div>
    </article>
  );
}