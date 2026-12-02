"use client";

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
        className={`inline-flex font-semibold text-tea underline ${className ?? ""}`}
        download
        onClick={() => trackEvent("download_unlock", { file })}
      >
        Download PDF
      </a>
    );
  }

  return (
    <div className={className}>
      {!showForm ? (
        <Button type="button" variant="secondary" onClick={() => setShowForm(true)}>
          {triggerLabel}
        </Button>
      ) : (
        <LeadForm
          locale={locale}
          defaultInterest="Download"
          onSuccess={() => {
            setUnlocked(true);
            trackEvent("download_unlock", { file });
          }}
        />
      )}
    </div>
  );
}