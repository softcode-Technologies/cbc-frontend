"use client";

import { locales, localeNames, type Locale } from "@/lib/i18n/config";
import { useTranslation } from "@/lib/i18n/I18nProvider";

// Accessible language picker. Kept as a native <select> so it works without JS
// styling assumptions and is keyboard/screen-reader friendly.
export function LocaleSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useTranslation();

  return (
    <label className={`inline-flex items-center gap-1 ${className}`}>
      <span className="sr-only">{t("language.label")}</span>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="text-navy-600"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path
          d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
      <select
        aria-label={t("language.label")}
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="cursor-pointer rounded-md border-none bg-transparent py-1 pr-1 text-sm font-medium text-navy-700 hover:text-navy-900 focus-visible:ring-2"
      >
        {locales.map((l) => (
          <option key={l} value={l}>
            {localeNames[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
