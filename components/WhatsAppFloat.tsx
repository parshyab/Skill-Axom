"use client";

import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { whatsappUrl, type Locale } from "@/lib/site";

export function WhatsAppFloat({ locale }: { locale: Locale }) {
  return (
    <a
      href={whatsappUrl(locale)}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom,1.25rem))] right-[max(1rem,env(safe-area-inset-right,1rem))] z-40 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full bg-[#25D366] px-3 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-[#1fb35a] focus-visible:outline-tea sm:bottom-5 sm:right-5 sm:px-4 sm:py-3"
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