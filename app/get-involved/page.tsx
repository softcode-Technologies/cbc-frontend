import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SimpleForm } from "@/components/SimpleForm";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Register, volunteer, partner or sponsor, donate, and join the newsletter to support Career Business Masterclass's mission.",
};

const ways = [
  {
    title: "Attend",
    body: "Join a seminar and grow across any of the five tracks.",
    href: "/events",
    cta: "See events",
  },
  {
    title: "Mentor",
    body: "Share your experience and pour into the next generation.",
    href: "#partner",
    cta: "Become a mentor",
  },
  {
    title: "Partner / Sponsor",
    body: "Help us reach more believers and expand the programme.",
    href: "/partners#apply",
    cta: "Partner with us",
  },
  {
    title: "Give",
    body: "Support the mission with a one-off or recurring gift.",
    href: "/give",
    cta: "Donate",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Be part of the movement"
        intro="There are many ways to support the work of raising spiritually grounded, economically empowered believers."
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ways.map((w) => (
              <div
                key={w.title}
                className="flex flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm"
              >
                <h2 className="text-lg font-bold">{w.title}</h2>
                <p className="mt-2 flex-1 text-sm text-navy-700">{w.body}</p>
                <a
                  href={w.href}
                  className="mt-4 text-sm font-semibold text-gold-600 hover:text-gold-500"
                >
                  {w.cta} →
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="partner" className="bg-navy-50 py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Partner, mentor, or volunteer</h2>
            <p className="mt-3 text-navy-700">
              Tell us how you&apos;d like to get involved and our team will reach
              out with next steps.
            </p>
            <SimpleForm
              endpoint="/api/leads"
              submitLabel="Send"
              successMessage="Thank you! Our team will be in touch."
              fields={[
                { name: "name", label: "Full name", required: true },
                { name: "email", label: "Email", type: "email", required: true },
                {
                  name: "interest",
                  label: "I'd like to…",
                  type: "select",
                  required: true,
                  options: ["Mentor", "Partner / Sponsor", "Volunteer", "Donate"],
                },
                { name: "message", label: "Message", type: "textarea" },
              ]}
            />
          </div>

          <div id="newsletter" className="h-fit rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold">Join the newsletter</h2>
            <p className="mt-3 text-navy-700">
              Be the first to hear about new seminars, resources, and
              opportunities.
            </p>
            <div className="mt-6">
              <SimpleForm
                endpoint="/api/newsletter"
                submitLabel="Subscribe"
                successMessage="You're subscribed. Welcome!"
                fields={[
                  { name: "name", label: "First name" },
                  { name: "email", label: "Email", type: "email", required: true },
                ]}
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
