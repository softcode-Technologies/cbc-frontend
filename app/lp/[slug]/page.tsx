import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Countdown } from "@/components/landing/Countdown";
import { Reveal } from "@/components/landing/Reveal";
import { LocalDate } from "@/components/LocalDate";
import { getLandingPage, getLandingSlugs, type LandingPage } from "@/lib/landing";
import { site } from "@/lib/site";

// Campaign pages change rarely; the admin panel purges this tag on every save.
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getLandingSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const page = await getLandingPage(params.slug);
  if (!page) return { title: "Not found" };

  const title = page.meta_title ?? page.title;
  const description = page.meta_description ?? page.summary ?? site.mission;

  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
    alternates: { canonical: `/lp/${page.slug}` },
  };
}

/* ------------------------------------------------------------------ atoms */

function CtaButton({
  page,
  size = "lg",
  className = "",
}: {
  page: LandingPage;
  size?: "lg" | "md";
  className?: string;
}) {
  const sizing = size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm";
  const classes =
    `group inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 font-bold text-navy-900 ` +
    `shadow-[0_12px_30px_-12px_rgba(0,31,94,0.45)] ring-1 ring-navy-900/5 transition ` +
    `hover:-translate-y-0.5 hover:bg-gold-400 ${sizing} ${className}`;
  const label = (
    <>
      {page.cta_label}
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-1"
      >
        <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );

  return page.cta_href.startsWith("/") ? (
    <Link href={page.cta_href} className={classes}>
      {label}
    </Link>
  ) : (
    <a href={page.cta_href} className={classes}>
      {label}
    </a>
  );
}

function Chip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/80 px-3.5 py-2 text-sm font-medium text-navy-700 shadow-sm backdrop-blur">
      <span className="text-gold-600" aria-hidden="true">
        {icon}
      </span>
      {children}
    </span>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">{children}</p>
  );
}

const icons = {
  calendar: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  pin: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  ticket: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
  people: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="2" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 6.2a3 3 0 0 1 0 5.6M17.5 19a5 5 0 0 0-2-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  check: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

/** A speaker portrait, or a brand monogram when no photo has been uploaded. */
function Portrait({ page }: { page: LandingPage }) {
  if (page.speaker_photo_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={page.speaker_photo_url}
        alt={page.speaker_name ?? "Speaker"}
        className="h-full w-full object-cover object-top"
      />
    );
  }
  return (
    <div className="grid h-full w-full place-items-center bg-navy-50">
      <span className="font-serif text-6xl font-bold text-navy-800">
        {(page.speaker_name ?? site.shortName).charAt(0)}
      </span>
    </div>
  );
}

function paragraphs(text: string) {
  return text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
}

function Prose({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`space-y-4 ${className}`}>
      {paragraphs(text).map((p) => (
        <p key={p.slice(0, 40)} className="leading-relaxed text-navy-700">
          {p}
        </p>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------- page */

export default async function LandingPageRoute({
  params,
}: {
  params: { slug: string };
}) {
  const page = await getLandingPage(params.slug);
  if (!page) notFound();

  const year = new Date().getFullYear();

  return (
    // pb-24 leaves room for the fixed mobile CTA bar.
    <div className="bg-white pb-24 lg:pb-0">
      {/* Reveal animations start hidden; without JS they must not stay that way. */}
      <noscript>
        <style
          dangerouslySetInnerHTML={{
            __html: ".lp-reveal{opacity:1 !important;transform:none !important}",
          }}
        />
      </noscript>

      {/* ============================================================ HERO */}
      <section className="lp-hero-bg lp-grid relative overflow-hidden">
        {/* Optional campaign banner, heavily faded so the copy stays legible. */}
        {page.hero_image_url && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={page.hero_image_url} alt="" className="h-full w-full object-cover opacity-[0.1]" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80" />
          </div>
        )}

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
          {/* Deliberately not the site header — just a brand mark and a way back. */}
          <div className="flex items-center justify-between gap-4 py-6">
            <Link href="/" className="flex items-center gap-2.5" aria-label={site.name}>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-800 font-serif text-base font-bold text-gold-500">
                {site.shortName.charAt(0)}
              </span>
              <span className="text-sm font-semibold tracking-wide text-navy-800">
                {site.name}
              </span>
            </Link>
            <Link
              href="/login"
              className="hidden text-sm font-medium text-navy-600 hover:text-navy-900 sm:block"
            >
              Already registered? Sign in
            </Link>
          </div>

          <div className="grid items-center gap-12 pb-16 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-10">
            {/* ---------------------------------------------- hero copy */}
            <Reveal>
              {page.eyebrow && (
                <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-navy-100 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-800 shadow-sm">
                  <span className="lp-pulse h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
                  {page.eyebrow}
                </p>
              )}

              <h1 className="text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
                {page.title}
              </h1>

              {page.subtitle && (
                <p className="lp-gradient-text mt-5 font-serif text-xl font-semibold leading-snug sm:text-2xl">
                  {page.subtitle}
                </p>
              )}

              {page.summary && (
                <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-700">
                  {page.summary}
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-2.5">
                {page.starts_at && (
                  <Chip icon={icons.calendar}>
                    <LocalDate iso={page.starts_at} compact />
                  </Chip>
                )}
                {page.mode && <Chip icon={icons.people}>{page.mode}</Chip>}
                {page.location && <Chip icon={icons.pin}>{page.location}</Chip>}
                {page.price_label && <Chip icon={icons.ticket}>{page.price_label}</Chip>}
              </div>

              <div className="mt-9 flex flex-col items-start gap-3">
                <CtaButton page={page} />
                {page.cta_note && (
                  <p className="text-xs font-medium text-navy-600">{page.cta_note}</p>
                )}
              </div>
            </Reveal>

            {/* ------------------------------------------ speaker portrait */}
            <Reveal delay={120} className="lg:pl-4">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                {/* Offset accent frame behind the portrait. */}
                <div
                  className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border-2 border-gold-500/60"
                  aria-hidden="true"
                />
                <div className="relative rounded-[2rem] border border-navy-100 bg-white p-3 shadow-xl">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-navy-50">
                    <Portrait page={page} />
                  </div>
                  {(page.speaker_name || page.speaker_title) && (
                    <div className="px-3 pb-2 pt-4">
                      {page.speaker_name && (
                        <p className="font-serif text-lg font-bold leading-tight text-navy-900">
                          {page.speaker_name}
                        </p>
                      )}
                      {page.speaker_title && (
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-navy-600">
                          {page.speaker_title}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {page.stats.length > 0 && (
                  <div className="lp-float absolute -left-5 top-10 hidden rounded-2xl border border-navy-100 bg-white px-4 py-3 shadow-lg lg:block">
                    <p className="font-serif text-xl font-bold text-navy-900">
                      {page.stats[0].value}
                    </p>
                    <p className="mt-0.5 max-w-[9rem] text-[11px] leading-tight text-navy-600">
                      {page.stats[0].label}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ======================================================= COUNTDOWN */}
      {page.starts_at && (
        <section className="border-y border-navy-100 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-7 px-5 py-9 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
            <div className="flex flex-col items-center gap-4 lg:flex-row lg:gap-7">
              <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gold-600 lg:text-left">
                Doors open in
              </p>
              <Countdown startsAt={page.starts_at} endsAt={page.ends_at} tone="light" />
            </div>
            <div className="text-center text-sm text-navy-600 lg:text-right">
              <p className="font-semibold text-navy-900">
                <LocalDate iso={page.starts_at} />
              </p>
              {page.location && <p className="mt-1">{page.location}</p>}
            </div>
          </div>
        </section>
      )}

      {/* ==================================================== THE SITUATION */}
      {(page.pain_points.length > 0 || page.pain_intro) && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto w-full max-w-5xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>Sound like you?</Eyebrow>
              {page.pain_heading && (
                <h2 className="text-3xl font-bold sm:text-4xl">{page.pain_heading}</h2>
              )}
              {page.pain_intro && (
                <p className="mt-4 text-lg leading-relaxed text-navy-700">{page.pain_intro}</p>
              )}
            </Reveal>

            {page.pain_points.length > 0 && (
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {page.pain_points.map((point, i) => (
                  <Reveal key={point} delay={i * 70}>
                    <p className="h-full rounded-2xl border border-navy-100 border-l-4 border-l-gold-500 bg-navy-50/50 p-6 text-lg leading-relaxed text-navy-800">
                      {point}
                    </p>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ========================================================= PROMISE */}
      {(page.overview || page.overview_heading) && (
        <section className="lp-cream border-y border-navy-100/70 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <Reveal>
                <Eyebrow>The promise</Eyebrow>
                {page.overview_heading && (
                  <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                    {page.overview_heading}
                  </h2>
                )}
                {page.overview && <Prose text={page.overview} className="mt-6 text-lg" />}
                <CtaButton page={page} size="md" className="mt-8" />
              </Reveal>

              {page.stats.length > 0 && (
                <Reveal delay={100}>
                  <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                    {page.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm"
                      >
                        <p className="font-serif text-2xl font-bold text-navy-900">{stat.value}</p>
                        <p className="mt-1.5 text-sm leading-snug text-navy-700">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ============================================ WHAT YOU LEAVE WITH */}
      {page.benefits.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>Take-aways</Eyebrow>
              <h2 className="text-3xl font-bold sm:text-4xl">
                {page.benefits_heading ?? "What you leave with"}
              </h2>
              {page.benefits_intro && (
                <p className="mt-4 text-lg leading-relaxed text-navy-700">{page.benefits_intro}</p>
              )}
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {page.benefits.map((benefit, i) => (
                <Reveal key={benefit.title} delay={i * 70}>
                  <article className="group h-full rounded-3xl border border-navy-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-gold-500 hover:shadow-lg">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy-50 font-serif text-lg font-bold text-navy-800 transition group-hover:bg-gold-500 group-hover:text-navy-900">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 text-lg font-bold leading-snug">{benefit.title}</h3>
                    <p className="mt-3 leading-relaxed text-navy-700">{benefit.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================= STORIES */}
      {page.stories.length > 0 && (
        <section className="lp-soft border-y border-navy-100/70 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>Two people you might recognise</Eyebrow>
              {page.stories_heading && (
                <h2 className="text-3xl font-bold sm:text-4xl">{page.stories_heading}</h2>
              )}
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {page.stories.map((story, i) => (
                <Reveal key={story.name} delay={i * 100}>
                  <article className="relative h-full overflow-hidden rounded-3xl border border-navy-100 bg-white p-8 shadow-sm">
                    <span
                      className="pointer-events-none absolute -right-2 -top-6 font-serif text-[7rem] leading-none text-navy-50"
                      aria-hidden="true"
                    >
                      &ldquo;
                    </span>
                    <div className="relative">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-600">
                        {story.name}
                      </p>
                      {story.headline && (
                        <h3 className="mt-2 text-xl font-bold leading-snug">{story.headline}</h3>
                      )}
                      <Prose text={story.body} className="mt-5" />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {page.stories_conclusion && (
              <Reveal delay={120}>
                <div className="mx-auto mt-10 max-w-3xl rounded-3xl border-l-4 border-gold-500 bg-white p-8 shadow-sm">
                  <Prose text={page.stories_conclusion} className="text-lg" />
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* =============================================== IMAGINE LEAVING */}
      {page.outcomes.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto w-full max-w-5xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>Picture it</Eyebrow>
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                {page.outcomes_heading ?? "What you could walk away with"}
              </h2>
              {page.outcomes_intro && (
                <p className="mt-4 text-lg leading-relaxed text-navy-700">{page.outcomes_intro}</p>
              )}
            </Reveal>

            <div className="mt-12 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {page.outcomes.map((outcome, i) => (
                <Reveal key={outcome} delay={i * 60}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-md">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-500 text-navy-900">
                      {icons.check}
                    </span>
                    <p className="text-base font-medium leading-relaxed text-navy-800">{outcome}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================== SPEAKER */}
      {(page.speaker_bio || page.speaker_credentials.length > 0) && (
        <section className="lp-cream border-y border-navy-100/70 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <Reveal>
                <div className="relative mx-auto max-w-xs lg:max-w-none">
                  <div
                    className="absolute -bottom-3 -left-3 h-full w-full rounded-[2rem] bg-navy-100/70"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-navy-100 bg-white shadow-lg">
                    <Portrait page={page} />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <Eyebrow>Your host</Eyebrow>
                {page.speaker_name && (
                  <h2 className="text-3xl font-bold sm:text-4xl">{page.speaker_name}</h2>
                )}
                {page.speaker_title && (
                  <p className="mt-3 max-w-2xl font-medium leading-relaxed text-navy-600">
                    {page.speaker_title}
                  </p>
                )}
                {page.speaker_bio && <Prose text={page.speaker_bio} className="mt-7" />}

                {page.speaker_credentials.length > 0 && (
                  <ul className="mt-8 flex flex-wrap gap-2.5">
                    {page.speaker_credentials.map((credential) => (
                      <li
                        key={credential}
                        className="rounded-full border border-navy-100 bg-white px-4 py-2 text-xs font-medium text-navy-700 shadow-sm"
                      >
                        {credential}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================== AGENDA */}
      {page.agenda.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto w-full max-w-4xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>Run of show</Eyebrow>
              <h2 className="text-3xl font-bold sm:text-4xl">
                {page.agenda_heading ?? "How the day flows"}
              </h2>
            </Reveal>

            <ol className="mt-12 space-y-2">
              {page.agenda.map((item, i) => (
                <Reveal key={`${item.time}-${item.title}`} delay={i * 70}>
                  <li className="relative flex gap-6 rounded-2xl p-5 transition hover:bg-navy-50/60">
                    <div className="flex flex-col items-center">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-gold-500 bg-white font-serif text-sm font-bold text-navy-900">
                        {i + 1}
                      </span>
                      {i < page.agenda.length - 1 && (
                        <span className="mt-2 w-px flex-1 bg-navy-100" aria-hidden="true" />
                      )}
                    </div>
                    <div className="pb-4">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">
                        {item.time}
                      </p>
                      <h3 className="mt-1.5 text-xl font-bold">{item.title}</h3>
                      {item.description && (
                        <p className="mt-2 leading-relaxed text-navy-700">{item.description}</p>
                      )}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ========================================================= AUDIENCE */}
      {page.audience.length > 0 && (
        <section className="lp-soft border-y border-navy-100/70 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <Reveal>
                <Eyebrow>Who it is for</Eyebrow>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  {page.audience_heading ?? "Who this day is for"}
                </h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  If you see yourself on this list, this day was designed with you in mind.
                </p>
                <CtaButton page={page} size="md" className="mt-7" />
              </Reveal>

              <Reveal delay={100}>
                <ul className="grid gap-3">
                  {page.audience.map((group) => (
                    <li
                      key={group}
                      className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-5 py-4 shadow-sm"
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy-800 text-gold-400">
                        {icons.check}
                      </span>
                      <span className="font-medium text-navy-800">{group}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================= FAQS */}
      {page.faqs.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto w-full max-w-3xl px-5 sm:px-6 lg:px-8">
            <Reveal>
              <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Questions
              </p>
              <h2 className="text-center text-3xl font-bold sm:text-4xl">
                {page.faqs_heading ?? "Before you register"}
              </h2>
            </Reveal>

            <div className="mt-12 divide-y divide-navy-100 border-y border-navy-100">
              {page.faqs.map((faq) => (
                // <details> keeps the accordion working without any JavaScript.
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-navy-100 text-navy-700 transition group-open:rotate-45 group-open:border-gold-500 group-open:bg-gold-500 group-open:text-navy-900">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-relaxed text-navy-700">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== FINAL CTA */}
      <section className="lp-hero-bg lp-grid relative overflow-hidden border-t border-navy-100 py-20 sm:py-24">
        <div className="relative mx-auto w-full max-w-3xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            {page.price_label && (
              <p className="mb-5 inline-flex rounded-full border border-navy-100 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy-800 shadow-sm">
                {page.price_label}
              </p>
            )}
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {page.closing_heading ?? "Your seat is waiting."}
            </h2>
            {page.closing_body ? (
              <div className="mx-auto mt-5 max-w-xl text-lg">
                <Prose text={page.closing_body} />
              </div>
            ) : (
              page.summary && (
                <p className="mx-auto mt-5 max-w-xl leading-relaxed text-navy-700">
                  {page.summary}
                </p>
              )
            )}

            {page.starts_at && (
              <div className="mt-10 flex justify-center">
                <Countdown startsAt={page.starts_at} endsAt={page.ends_at} tone="light" />
              </div>
            )}

            <div className="mt-10 flex flex-col items-center gap-3">
              <CtaButton page={page} />
              {page.cta_note && (
                <p className="text-xs font-medium text-navy-600">{page.cta_note}</p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================== FOOTER */}
      {/* Minimal by design — a campaign page should not offer 30 ways to leave. */}
      <footer className="border-t border-navy-100 bg-navy-50/70 py-10 text-navy-600">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 px-5 text-sm sm:px-6 lg:flex-row lg:px-8">
          <p className="text-center lg:text-left">
            © {year} {site.name}. {site.motto}.
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Legal">
            <Link href="/" className="hover:text-navy-900">
              Main site
            </Link>
            <Link href="/contact" className="hover:text-navy-900">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-navy-900">
              Privacy
            </Link>
          </nav>
        </div>
      </footer>

      {/* Fixed CTA so the ask is never more than a thumb away on mobile. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-100 bg-white/95 p-3 backdrop-blur lg:hidden">
        <CtaButton page={page} size="md" className="w-full" />
      </div>
    </div>
  );
}
