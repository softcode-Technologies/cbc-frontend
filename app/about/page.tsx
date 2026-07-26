import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site, coreObjectives } from "@/lib/site";
import { getMentors } from "@/lib/mentors";

export const metadata: Metadata = {
  title: "About",
  description: site.vision,
};

export default async function AboutPage() {
  // Founder profile is content managed in the backend (Filament admin) — not
  // hardcoded here. We fetch it and feature the founder if present.
  const mentors = await getMentors();
  const founder = mentors.find((m) => m.slug === "dr-nathaniel-babajide");

  return (
    <>
      <PageHero
        eyebrow="About"
        title="Faith and excellence, working together"
        intro="Career Business Masterclass equips believers to thrive professionally and financially while advancing God's Kingdom."
      />

      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Our Vision</h2>
            <p className="mt-4 leading-relaxed text-navy-700">{site.vision}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-navy-700">{site.mission}</p>
          </div>
        </Container>
      </section>

      <section className="bg-navy-50 py-16">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border-l-4 border-gold-500 bg-white p-8 shadow-sm">
            <p className="font-serif text-xl italic leading-relaxed text-navy-800">
              &ldquo;{site.scripture.text}&rdquo;
            </p>
            <p className="mt-4 font-semibold text-gold-600">— {site.scripture.ref}</p>
            <p className="mt-6 text-navy-700">
              Our biblical foundation shapes everything: we believe excellence in
              work is an act of worship, and that prosperity is a tool for Kingdom
              impact, not an end in itself.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="What we are committed to"
            title="Our core objectives"
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {coreObjectives.map((obj) => (
              <li
                key={obj}
                className="flex gap-3 rounded-lg border border-navy-100 p-4"
              >
                <span className="mt-1 text-gold-500" aria-hidden="true">◆</span>
                <span className="text-sm text-navy-700">{obj}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-navy-50 py-16">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Meet the Founder"
            intro="The vision behind Career Business Masterclass."
          />

          {founder ? (
            <div className="mt-8 grid gap-8 rounded-2xl bg-white p-8 shadow-sm lg:grid-cols-[auto_1fr] lg:p-10">
              <div className="flex flex-col items-center text-center lg:w-56">
                {founder.photo_url ? (
                  // Explicit source aspect ratio (671×956) so the full portrait
                  // shows with zero cropping at every responsive width.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={founder.photo_url}
                    alt={founder.name}
                    width={671}
                    height={956}
                    className="aspect-[671/956] w-40 rounded-2xl object-cover shadow-md sm:w-48 lg:w-full lg:max-w-[224px]"
                  />
                ) : (
                  <div
                    className="grid aspect-[671/956] w-40 place-items-center rounded-2xl bg-navy-800 font-serif text-5xl font-bold text-gold-500 sm:w-48 lg:w-full lg:max-w-[224px]"
                    aria-hidden="true"
                  >
                    {founder.name.replace(/^Dr\.?\s*/i, "").charAt(0)}
                  </div>
                )}
                <p className="mt-4 font-bold text-navy-900">{founder.name}</p>
                <p className="mt-1 text-sm text-gold-600">{founder.role}</p>
                <ul className="mt-4 flex flex-wrap justify-center gap-2">
                  {founder.expertise.map((x) => (
                    <li
                      key={x}
                      className="rounded-full bg-navy-50 px-3 py-1 text-xs text-navy-700"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="prose-kwla max-w-prose">
                {founder.bio.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-8 text-navy-600">
              The founder&apos;s profile will appear here once published.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
