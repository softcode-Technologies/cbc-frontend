import Link from "next/link";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { site, coreObjectives } from "@/lib/site";
import { tracks } from "@/lib/programmes";
import { getEvents } from "@/lib/events";
import { getTestimonials } from "@/lib/testimonials";
import { getSiteSettings } from "@/lib/settings";

export default async function HomePage() {
  const [events, testimonials, settings] = await Promise.all([
    getEvents(),
    getTestimonials(),
    getSiteSettings(),
  ]);
  const nextEvent = events.find((e) => e.status === "upcoming");
  // Hero portrait + masterclass headline come from the admin's Branding
  // settings, so staff can swap the photo or wording without a deploy.
  const heroTitle = settings.hero_title;
  const heroSubtitle = settings.hero_subtitle;
  const heroImage = settings.hero_image_url;
  const showHeroFeature = Boolean(heroImage || heroTitle || heroSubtitle);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #e6ff2a 0, transparent 40%), radial-gradient(circle at 80% 0%, #e6ff2a 0, transparent 35%)",
          }}
          aria-hidden="true"
        />
        <Container className="relative py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="mb-4 inline-block rounded-full border border-gold-500/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
                {site.programme}
              </p>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-white">
                {site.motto}
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-navy-100/90">
                {site.vision}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/events" variant="primary">
                  Register for the next seminar
                </Button>
                <Button href="/programmes" variant="ghost">
                  Explore the programmes
                </Button>
              </div>
              <p className="mt-10 max-w-xl border-l-2 border-gold-500 pl-4 text-sm italic text-navy-100/80">
                &ldquo;{site.scripture.text}&rdquo;
                <span className="mt-1 block not-italic font-semibold text-gold-400">
                  — {site.scripture.ref}
                </span>
              </p>
            </div>

            {showHeroFeature && (
              <figure className="mx-auto w-full max-w-xs text-center lg:mx-0 lg:w-72">
                {heroImage && (
                  // Explicit source aspect ratio (671×956) so the full portrait
                  // shows with no cropping at every responsive width.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={heroImage}
                    alt={heroSubtitle ? `${heroSubtitle.replace(/^with\s+/i, "")}` : "Founder"}
                    width={671}
                    height={956}
                    className="aspect-[671/956] w-full rounded-2xl border border-gold-500/30 object-cover shadow-2xl"
                  />
                )}
                {(heroTitle || heroSubtitle) && (
                  <figcaption className={heroImage ? "mt-5" : undefined}>
                    {heroTitle && (
                      <p className="text-xl font-bold leading-snug text-white">
                        {heroTitle}
                      </p>
                    )}
                    {heroSubtitle && (
                      <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-gold-400">
                        {heroSubtitle}
                      </p>
                    )}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
        </Container>
      </section>

      {/* Mission strip */}
      <section className="border-b border-navy-100 bg-navy-50">
        <Container className="grid gap-8 py-12 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold">Our Mission</h2>
            <p className="mt-3 text-navy-700 leading-relaxed">{site.mission}</p>
          </div>
          <div>
            <h2 className="text-xl font-bold">Who it&apos;s for</h2>
            <p className="mt-3 text-navy-700 leading-relaxed">
              Church youths, graduates and job seekers, working professionals,
              entrepreneurs and business owners — anyone ready to grow in
              competence, character, and Kingdom impact.
            </p>
          </div>
        </Container>
      </section>

      {/* Programmes */}
      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="Programmes"
            title="Five tracks. One transformed life."
            intro="Every track blends practical, world-class skills with biblical principles for stewardship and excellence."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track) => (
              <Link
                key={track.slug}
                href={`/programmes/${track.slug}`}
                className="group rounded-xl border border-navy-100 bg-white p-6 shadow-sm transition hover:border-gold-400 hover:shadow-md"
              >
                <h3 className="text-lg font-bold group-hover:text-gold-600">
                  {track.title}
                </h3>
                <p className="mt-2 text-sm text-navy-700">{track.tagline}</p>
                <p className="mt-4 text-sm font-semibold text-gold-600">
                  View track →
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Objectives */}
      <section className="bg-navy-50 py-16">
        <Container>
          <SectionHeading
            eyebrow="Why we exist"
            title="Our core objectives"
            align="center"
          />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {coreObjectives.map((obj) => (
              <li key={obj} className="flex gap-3 rounded-lg bg-white p-4 shadow-sm">
                <span className="mt-1 text-gold-500" aria-hidden="true">◆</span>
                <span className="text-sm text-navy-700">{obj}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-16">
          <Container>
            <SectionHeading
              eyebrow="Impact"
              title="Stories from our community"
              align="center"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <figure
                  key={i}
                  className="flex flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm"
                >
                  <span className="font-serif text-4xl leading-none text-gold-400" aria-hidden="true">
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 flex-1 text-sm text-navy-700">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-4 border-t border-navy-100 pt-4">
                    <span className="block text-sm font-bold text-navy-900">
                      {t.name}
                    </span>
                    {t.role && (
                      <span className="block text-xs text-navy-600">{t.role}</span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Next event CTA */}
      {nextEvent && (
        <section className="py-16">
          <Container>
            <div className="overflow-hidden rounded-2xl bg-navy-900 text-white">
              <div className="grid gap-6 p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                    Next event · {nextEvent.mode}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    {nextEvent.title}
                  </h2>
                  <p className="mt-2 text-navy-100/80">{nextEvent.summary}</p>
                </div>
                <Button href="/events" variant="primary">
                  See details &amp; register
                </Button>
              </div>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
