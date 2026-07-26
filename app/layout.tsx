import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { getSiteSettings } from "@/lib/settings";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.motto}`,
    template: `%s · ${site.shortName}`,
  },
  description: site.mission,
  keywords: [
    "Christian career development",
    "career business masterclass",
    "entrepreneurship",
    "financial empowerment",
    "mentorship",
    "leadership",
    "church business seminar",
  ],
  openGraph: {
    type: "website",
    title: `${site.name}`,
    description: site.mission,
    siteName: site.name,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.mission,
  },
  robots: { index: true, follow: true },
  applicationName: site.name,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: site.shortName,
  },
};

// PWA theme colour drives the browser/OS chrome when the app is installed.
export const viewport: Viewport = {
  themeColor: "#003399",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { logo_url } = await getSiteSettings();

  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy-800 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <I18nProvider>
          <Header logoUrl={logo_url} />
          <main id="main">{children}</main>
          <Footer />
        </I18nProvider>
        <CookieConsent />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
