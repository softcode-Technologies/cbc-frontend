// i18n configuration (Phase 3). English-first; adding a language is a two-step
// change: drop a dictionary JSON in ./dictionaries and add its code + label here.
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Human-readable names shown in the language switcher (each in its own language).
export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
};

// Cookie the chosen locale is persisted in (read on the client at startup).
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
