"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { Button } from "./Button";
import { NotificationBell } from "./NotificationBell";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { useTranslation } from "@/lib/i18n/I18nProvider";
import { isBareLayout, nav, site } from "@/lib/site";

export function Header({ logoUrl }: { logoUrl?: string | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();

  // Marketing landing pages are deliberately chrome-free.
  if (isBareLayout(pathname)) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-5 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label={site.name}
        >
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt={site.name} className="h-9 w-auto max-w-[140px] object-contain" />
          ) : (
            <span className="grid h-9 w-9 place-items-center rounded-md bg-navy-800 font-serif text-base font-bold text-gold-500">
              {site.shortName.charAt(0)}
            </span>
          )}
          <span className="leading-tight">
            <span className="block whitespace-nowrap text-sm font-bold text-navy-900">
              {site.shortName}
            </span>
            <span className="hidden whitespace-nowrap text-[11px] text-navy-600 sm:block">
              {site.name}
            </span>
          </span>
        </Link>

        {/* Desktop nav — flex-1 middle region; scrolls internally as a safety
            net on tighter widths instead of overlapping brand/actions. */}
        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 overflow-x-auto xl:flex [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Primary"
        >
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium ${
                  active
                    ? "text-gold-600"
                    : "text-navy-700 hover:text-navy-900"
                }`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <LocaleSwitcher />
          <NotificationBell />
          <Link
            href="/login"
            className="text-sm font-medium text-navy-700 hover:text-navy-900"
          >
            {t("header.memberLogin")}
          </Link>
          <Button href="/events" variant="primary">
            {t("header.register")}
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-md p-2 text-navy-800 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav id="mobile-nav" className="border-t border-navy-100 bg-white xl:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm font-medium text-navy-700 hover:bg-navy-50"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2.5 text-sm font-medium text-navy-700 hover:bg-navy-50"
            >
              {t("header.memberLogin")}
            </Link>
            <LocaleSwitcher className="px-2 py-2.5" />
            <Button href="/events" variant="primary" className="mt-2">
              {t("header.register")}
            </Button>
          </Container>
        </nav>
      )}
    </header>
  );
}
