import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SimpleForm } from "@/components/SimpleForm";
import { getPartners, tierMeta, type Partner } from "@/lib/partners";

export const metadata: Metadata = {
  title: "Partners & Sponsors",
  description:
    "The organisations partnering with and sponsoring Career Business Masterclass to empower believers in business, career, and leadership. Become a partner.",
};

// ISR: refresh the partner wall periodically as staff publish new sponsors.
export const revalidate = 300;

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0))
    .join("")
    .toUpperCase();
}

export default async function PartnersPage() {
  const partners = await getPartners();
  const ordered = [...partners].sort(
    (a, b) => tierMeta[a.tier].rank - tierMeta[b.tier].rank
  );

  return (
    <>
      <PageHero
        eyebrow="Partners & Sponsors"
        title="Partner with the mission"
        intro="We're grateful for the organisations helping us equip believers for excellence in business, career, and leadership. Join them."
      />

      <section className="py-16">
        <Container>
          {ordered.length === 0 ? (
            <p className="text-center text-navy-600">
              Our partners will be announced here soon.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ordered.map((p: Partner) => {
                const card = (
                  <>
                    <div className="flex items-center gap-4">
                      {p.logo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.logo_url}
                          alt={`${p.organisation} logo`}
                          className="h-14 w-14 rounded-lg object-contain"
                        />
                      ) : (
                        <div
                          className="grid h-14 w-14 place-items-center rounded-lg bg-navy-100 font-serif text-lg font-bold text-navy-700"
                          aria-hidden="true"
                        >
                          {initials(p.organisation)}
                        </div>
                      )}
                      <div>
                        <h2 className="text-lg font-bold">{p.organisation}</h2>
                        <span className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                          {tierMeta[p.tier].label}
                        </span>
                      </div>
                    </div>
                    {p.blurb && (
                      <p className="mt-4 text-sm text-navy-700">{p.blurb}</p>
                    )}
                  </>
                );

                const classes =
                  "block rounded-2xl border border-navy-100 bg-white p-6 shadow-sm";

                return p.website ? (
                  <a
                    key={p.organisation}
                    href={p.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${classes} transition hover:border-gold-400 hover:shadow-md`}
                  >
                    {card}
                  </a>
                ) : (
                  <div key={p.organisation} className={classes}>
                    {card}
                  </div>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      <section id="apply" className="bg-navy-50 py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Become a partner or sponsor</h2>
            <p className="mt-3 text-navy-700">
              Whether you&apos;re a business, church, or foundation, your support
              helps us reach more believers with practical, faith-anchored
              empowerment. Tell us about your organisation and our team will be
              in touch.
            </p>
            <p className="mt-3 text-sm text-navy-600">
              Already a sponsor with an account? Manage your listing from your{" "}
              <a href="/sponsor" className="font-semibold text-gold-600 hover:underline">
                sponsor dashboard
              </a>
              .
            </p>
          </div>
          <div className="h-fit rounded-2xl bg-white p-8 shadow-sm">
            <SimpleForm
              endpoint="/api/partners/apply"
              submitLabel="Submit application"
              successMessage="Thank you! We've received your application and will be in touch."
              fields={[
                { name: "organisation", label: "Organisation", required: true },
                { name: "contact_name", label: "Contact name", required: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "website", label: "Website", type: "text" },
                {
                  name: "blurb",
                  label: "How would you like to partner?",
                  type: "textarea",
                },
              ]}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
