"use client";

import { useState } from "react";
import { site, type Locale } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { Button } from "./ui/Button";
import { LeadForm } from "./LeadForm";

type RazorpayKey = "aiBasics" | "aiAtWork" | "yearlyLearner" | "yearlyPro";

export function PlanCTA({
  locale,
  label,
  planId,
  leadInterest,
  razorpayKey,
  className,
}: {
  locale: Locale;
  label: string;
  planId: string;
  leadInterest: string;
  razorpayKey: RazorpayKey;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const link = site.razorpay[razorpayKey];

  function onClick() {
    trackEvent("plan_click", { plan: planId });
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
      return;
    }
    setOpen(true);
  }

  return (
    <>
      <Button type="button" onClick={onClick} className={className}>
        {label}
      </Button>
      {open ? (
        <div className="mt-4 rounded-2xl border border-mist bg-rice p-4">
          <LeadForm locale={locale} defaultInterest={leadInterest} onSuccess={() => setOpen(false)} />
        </div>
      ) : null}
    </>
  );
}