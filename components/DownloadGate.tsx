"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/site";
import { Button } from "./ui/Button";
import { LeadForm } from "./LeadForm";

export function DownloadGate({
  locale,
  file,
  triggerLabel,
  className,
}: {
  locale: Locale;
  file: string;
  triggerLabel: string;
  className?: string;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [showForm, setShowForm] = useState(false);

  if (unlocked) {
    return (
      <a
        href={file}
        download
        onClick={() => trackEvent("download_unlock", { file })}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rice px-5 py-3 text-[13px] font-medium text-surface shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all hover:bg-white/90 sm:w-auto md:text-sm ${className ?? ""}`}
      >
        <Download className="icon-inline h-4 w-4" aria-hidden />
        Download PDF
      </a>
    );
  }

  return (
    <div className={className}>
      {!showForm ? (
        <Button type="button" variant="primary" className="w-full sm:w-auto" onClick={() => setShowForm(true)}>
          {triggerLabel}
        </Button>
      ) : (
        <div className="rounded-[16px] border border-border bg-surface-2/80 p-4">
          <LeadForm
            locale={locale}
            defaultInterest="Download"
            onSuccess={() => {
              setUnlocked(true);
              trackEvent("download_unlock", { file });
            }}
          />
        </div>
      )}
    </div>
  );
}