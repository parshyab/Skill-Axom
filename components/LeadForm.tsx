"use client";

import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { trackEvent } from "@/lib/analytics";
import { whatsappUrl, type Locale } from "@/lib/site";
import { Button } from "./ui/Button";
import { ButtonLink } from "./ui/Button";

const interests = [
  "AI Basics",
  "AI at Work",
  "Yearly Learner",
  "Yearly Pro",
  "Workshop",
  "Download",
] as const;

export function LeadForm({
  locale,
  defaultInterest = "AI Basics",
  onSuccess,
}: {
  locale: Locale;
  defaultInterest?: string;
  onSuccess?: () => void;
}) {
  const t = useTranslations("leadForm");
  const tCommon = useTranslations("common");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      whatsapp: String(data.get("whatsapp") ?? ""),
      email: String(data.get("email") ?? ""),
      interest: String(data.get("interest") ?? defaultInterest),
      website: String(data.get("website") ?? ""),
      locale,
    };
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed");
      trackEvent("lead_submit", { interest: payload.interest });
      setStatus("done");
      form.reset();
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="nouva-card p-6">
        <p className="font-medium text-rice">{t("thankYou")}</p>
        <ButtonLink
          href={whatsappUrl(locale)}
          className="mt-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          {tCommon("messageWhatsapp")}
        </ButtonLink>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium text-rice/90">{t("name")}</span>
        <input
          name="name"
          required
          autoComplete="name"
          className="mt-1 w-full rounded-xl border border-border bg-white/5 px-3 py-2.5 text-rice"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-rice/90">{t("whatsapp")}</span>
        <input
          name="whatsapp"
          required
          type="tel"
          autoComplete="tel"
          className="mt-1 w-full rounded-xl border border-border bg-white/5 px-3 py-2.5 text-rice"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-rice/90">{t("email")}</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          className="mt-1 w-full rounded-xl border border-border bg-white/5 px-3 py-2.5 text-rice"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-rice/90">{t("interest")}</span>
        <select
          name="interest"
          defaultValue={defaultInterest}
          className="mt-1 w-full rounded-xl border border-border bg-white/5 px-3 py-2.5 text-rice"
        >
          {interests.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <label className="sr-only" aria-hidden>
        {t("honeypot")}
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {status === "error" ? (
        <p className="text-sm text-red-700">Something went wrong. Try WhatsApp instead.</p>
      ) : null}
      <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
        {t("submit")}
      </Button>
    </form>
  );
}
