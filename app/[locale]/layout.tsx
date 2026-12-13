import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import {
  Inter,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Meetei_Mayek,
  Noto_Sans_Tamil,
  Onest,
  Poppins,
} from "next/font/google";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/lib/json-ld";
import type { Locale } from "@/lib/site";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});
const poppins = Poppins({
  weight: ["300", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto-bengali",
  display: "swap",
});
const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  display: "swap",
});
const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-noto-tamil",
  display: "swap",
});
const notoMeetei = Noto_Sans_Meetei_Mayek({
  subsets: ["meetei-mayek"],
  variable: "--font-noto-meetei",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <div
        className={`${onest.variable} ${inter.variable} ${poppins.variable} ${notoBengali.variable} ${notoDevanagari.variable} ${notoTamil.variable} ${notoMeetei.variable} locale-${locale} flex min-h-screen min-w-0 flex-col overflow-x-clip bg-surface text-ink`}
        lang={locale === "as" ? "as" : "en"}
      >
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <Header locale={locale as Locale} />
        <main className="w-full min-w-0 flex-1 overflow-x-clip">{children}</main>
        <Footer locale={locale as Locale} />
        <WhatsAppFloat locale={locale as Locale} />
      </div>
    </NextIntlClientProvider>
  );
}