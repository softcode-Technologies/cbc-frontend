import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SimpleForm } from "@/components/SimpleForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Career Business Masterclass.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        intro="Questions about the seminars, mentorship, or partnership? Reach out."
      />

      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold">Send a message</h2>
            <div className="mt-6">
              <SimpleForm
                endpoint="/api/contact"
                submitLabel="Send message"
                fields={[
                  { name: "name", label: "Full name", required: true },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "subject", label: "Subject" },
                  { name: "message", label: "Message", type: "textarea", required: true },
                ]}
              />
            </div>
          </div>

          <div className="h-fit rounded-2xl bg-navy-50 p-8">
            <h2 className="text-xl font-bold">Other ways to reach us</h2>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-navy-900">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="text-gold-600 hover:underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">WhatsApp</dt>
                <dd className="text-navy-700">{site.whatsapp}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">Follow us</dt>
                <dd className="mt-1 flex gap-3 text-navy-700">
                  <a href={site.socials.facebook} className="hover:text-gold-600">Facebook</a>
                  <a href={site.socials.instagram} className="hover:text-gold-600">Instagram</a>
                  <a href={site.socials.youtube} className="hover:text-gold-600">YouTube</a>
                  <a href={site.socials.linkedin} className="hover:text-gold-600">LinkedIn</a>
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
