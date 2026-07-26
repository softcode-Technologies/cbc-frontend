import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Career Business Masterclass collects, uses, and protects your personal data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        intro="A starting template. Have it reviewed by a qualified professional before launch to ensure GDPR and local-law compliance (plan.md §5)."
      />
      <section className="py-16">
        <Container className="prose-kwla max-w-prose">
          <h2 className="text-xl font-bold">Who we are</h2>
          <p>
            {site.name} (&ldquo;we&rdquo;) operates this website. Contact us at{" "}
            <a href={`mailto:${site.email}`} className="text-gold-600 underline">
              {site.email}
            </a>
            .
          </p>

          <h2 className="mt-8 text-xl font-bold">What we collect</h2>
          <p>
            Information you provide via our forms (name, email, phone, and event
            preferences) and basic analytics about how the site is used.
          </p>

          <h2 className="mt-8 text-xl font-bold">How we use it</h2>
          <p>
            To register you for events, respond to enquiries, send communications
            you opt into, and improve our programmes. We do not sell your data.
          </p>

          <h2 className="mt-8 text-xl font-bold">Your rights</h2>
          <p>
            Depending on your location (including under the EU GDPR), you may have
            the right to access, correct, or delete your data and to withdraw
            consent at any time. Contact us to exercise these rights.
          </p>

          <h2 className="mt-8 text-xl font-bold">Cookies</h2>
          <p>
            We use essential cookies and, with consent, analytics cookies. A
            cookie-consent banner should be added before launch.
          </p>

          <p className="mt-8 text-sm text-navy-500">
            This is placeholder content and not legal advice.
          </p>
        </Container>
      </section>
    </>
  );
}
