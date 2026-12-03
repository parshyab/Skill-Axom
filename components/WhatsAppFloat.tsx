"use client";

import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { whatsappUrl, type Locale } from "@/lib/site";

export function WhatsAppFloat({ locale }: { locale: Locale }) {
  return (
    <a
      href={whatsappUrl(locale)}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#1fb35a] focus-visible:outline-tea"
      aria-label="WhatsApp"
      onClick={() => trackEvent("whatsapp_click")}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle className="icon-inline h-5 w-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}