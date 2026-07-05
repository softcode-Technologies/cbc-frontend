"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import en from "./dictionaries/en.json";
import fr from "./dictionaries/fr.json";
import {
  defaultLocale,
  isLocale,
  LOCALE_COOKIE,
  type Locale,
} from "./config";

// Dictionaries are small JSON blobs, so bundling them client-side is cheap and
// lets us switch language instantly (no round-trip / full reload). English is
// the fallback source for any key a translation is missing.
const dictionaries: Record<Locale, Record<string, unknown>> = { en, fr };

type Dict = Record<string, unknown>;

// Resolve a dotted key path (e.g. "footer.explore") against a dictionary.
function lookup(dict: Dict, path: string): string | undefined {
  const value = path
    .split(".")
    .reduce<unknown>((acc, part) => (acc as Dict)?.[part], dict);
  return typeof value === "string" ? value : undefined;
}

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function readCookieLocale(): Locale | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`)
  );
  const value = match ? decodeURIComponent(match[1]) : undefined;
  return isLocale(value) ? value : undefined;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // SSR/first paint is always the default locale so the static HTML is
  // deterministic; the persisted choice is applied on the client after mount.
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const stored = readCookieLocale();
    if (stored && stored !== locale) {
      setLocaleState(stored);
      document.documentElement.lang = stored;
    }
    // Only run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    // Persist for a year so the choice survives reloads.
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  }, []);

  const t = useCallback(
    (key: string) =>
      lookup(dictionaries[locale], key) ??
      lookup(dictionaries[defaultLocale], key) ??
      key,
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useTranslation must be used within an I18nProvider");
  }
  return ctx;
}
