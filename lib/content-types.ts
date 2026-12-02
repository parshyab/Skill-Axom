export type LocalizedString = { en: string; as: string };

export type Locale = "en" | "as";

export function t(localized: LocalizedString, locale: Locale): string {
  return localized[locale] ?? localized.en;
}