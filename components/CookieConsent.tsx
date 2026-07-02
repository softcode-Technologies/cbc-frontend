"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";

// GDPR-friendly cookie consent (plan.md §5). Analytics scripts load ONLY after
// the visitor accepts. Configure analytics with either:
//   NEXT_PUBLIC_PLAUSIBLE_DOMAIN  (cookieless, privacy-first) or
//   NEXT_PUBLIC_GA_ID             (Google Analytics 4)
const STORAGE_KEY = "cbc-cookie-consent";

type Consent = "unknown" | "granted" | "denied";

export function CookieConsent() {
  const [consent, setConsent] = useState<Consent>("unknown");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "granted" || stored === "denied") setConsent(stored);
  }, []);

  function choose(value: "granted" | "denied") {
    window.localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  }

  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      {consent === "granted" && plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}

      {consent === "granted" && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
          </Script>
        </>
      )}

      {consent === "unknown" && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-100 bg-white/95 backdrop-blur"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-navy-700">
              We use cookies to understand how the site is used and improve your
              experience. See our{" "}
              <Link href="/privacy" className="font-semibold underline">
                privacy policy
              </Link>
              .
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="rounded-md border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
