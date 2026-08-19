"use client";

import Link from "next/link";
import { Container } from "./Container";
import { useTranslation } from "@/lib/i18n/I18nProvider";
import { usePathname } from "next/navigation";
import { isBareLayout, nav, site } from "@/lib/site";

export function Footer() {
  const { t } = useTranslation();
  const pathname = usePathname();

  // Landing pages ship their own minimal footer.
  if (isBareLayout(pathname)) return null;

  return (
    <footer className="mt-20 bg-navy-900 text-navy-100">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-lg font-bold text-white">{site.shortName}</p>
            <p className="mt-2 text-sm text-navy-100/80">{site.name}</p>
            <p className="mt-4 max-w-xs text-sm italic text-gold-400">
              &ldquo;{site.motto}&rdquo;
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              {t("footer.explore")}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-navy-100/80 hover:text-white">
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-400">
              {t("footer.stayConnected")}
            </p>
            <p className="mt-4 text-sm text-navy-100/80">
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
            <Link
              href="/get-involved#newsletter"
              className="mt-3 inline-block text-sm font-semibold text-gold-400 hover:text-gold-500"
            >
              {t("footer.newsletter")}
            </Link>
            <p className="mt-6 text-xs text-navy-100/60">{site.scripture.ref}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-navy-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {/* static year keeps build deterministic */}2026 {site.name}. {t("footer.rights")}
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">{t("footer.privacy")}</Link>
            <Link href="/contact" className="hover:text-white">{t("footer.contact")}</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
