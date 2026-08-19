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
  const sizing =
    size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm";
  const classes =
    `group inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 font-bold text-navy-900 ` +
    `shadow-[0_10px_34px_-10px_rgba(255,230,0,0.75)] transition hover:-translate-y-0.5 hover:bg-gold-400 ` +
    `${sizing} ${className}`;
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
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm text-white/85 backdrop-blur">
      <span className="text-gold-400" aria-hidden="true">
        {icon}
      </span>
      {children}
    </span>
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
  broadcast: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M6.5 6.5a8 8 0 0 0 0 11M17.5 6.5a8 8 0 0 1 0 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  check: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

/** A speaker portrait, or a brand monogram when no photo has been uploaded. */
function Portrait({ page, className = "" }: { page: LandingPage; className?: string }) {
  if (page.speaker_photo_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={page.speaker_photo_url}
        alt={page.speaker_name ?? "Speaker"}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }
  return (
    <div className={`grid h-full w-full place-items-center bg-navy-800 ${className}`}>
      <span className="font-serif text-6xl font-bold text-gold-500">
        {(page.speaker_name ?? site.shortName).charAt(0)}
      </span>
    </div>
  );
}

function paragraphs(text: string) {
  return text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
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
      <section className="lp-hero-bg lp-grid relative overflow-hidden text-white">
        {/* Optional campaign banner, dimmed so the copy stays legible. */}
        {page.hero_image_url && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={page.hero_image_url}
              alt=""
              className="h-full w-full object-cover opacity-[0.14]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-900/30 via-transparent to-navy-900/70" />
          </div>
        )}

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
          {/* Deliberately not the site header — just a brand mark and a way back. */}
          <div className="flex items-center justify-between gap-4 py-6">
            <Link href="/" className="flex items-center gap-2.5" aria-label={site.name}>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold-500 font-serif text-base font-bold text-navy-900">
                {site.shortName.charAt(0)}
              </span>
              <span className="text-sm font-semibold tracking-wide text-white/90">
                {site.name}
              </span>
            </Link>
            <Link
              href="/login"
              className="hidden text-sm font-medium text-white/70 hover:text-white sm:block"
            >
              Already registered? Sign in
            </Link>
          </div>

          <div className="grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-12">
            {/* ---------------------------------------------- hero copy */}
            <Reveal>
              {page.eyebrow && (
                <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                  <span className="lp-pulse h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
                  {page.eyebrow}
                </p>
              )}

              <h1 className="text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
                {page.title}
              </h1>

              {page.subtitle && (
                <p className="lp-gradient-text mt-5 font-serif text-xl font-semibold leading-snug sm:text-2xl">
                  {page.subtitle}
                </p>
              )}

              {page.summary && (
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
                  {page.summary}
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-2.5">
                {page.starts_at && (
                  <Chip icon={icons.calendar}>
                    <LocalDate iso={page.starts_at} compact />
                  </Chip>
                )}
                {page.mode && <Chip icon={icons.broadcast}>{page.mode}</Chip>}
                {page.location && <Chip icon={icons.pin}>{page.location}</Chip>}
                {page.price_label && <Chip icon={icons.ticket}>{page.price_label}</Chip>}
              </div>

              <div className="mt-9 flex flex-col items-start gap-3">
                <CtaButton page={page} />
                {page.cta_note && (
                  <p className="text-xs font-medium text-white/50">{page.cta_note}</p>
                )}
              </div>
            </Reveal>

            {/* ------------------------------------------ speaker + timer */}
            <Reveal delay={120} className="lg:pl-4">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                {/* Offset accent frame behind the portrait. */}
                <div
                  className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border-2 border-gold-400/40"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-navy-800 shadow-2xl">
                  <div className="aspect-[4/5] w-full">
                    <Portrait page={page} />
                  </div>
                  {/* Name plate reads over the bottom of the photo. */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900 via-navy-900/85 to-transparent p-5 pt-14">
                    {page.speaker_name && (
                      <p className="font-serif text-lg font-bold leading-tight text-white">
                        {page.speaker_name}
                      </p>
                    )}
                    {page.speaker_title && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/65">
                        {page.speaker_title}
                      </p>
                    )}
                  </div>
                </div>

                {page.stats.length > 0 && (
                  <div className="lp-float absolute -left-4 top-8 hidden rounded-2xl border border-white/15 bg-navy-900/85 px-4 py-3 shadow-xl backdrop-blur lg:block">
                    <p className="font-serif text-xl font-bold text-gold-400">
                      {page.stats[0].value}
                    </p>
                    <p className="mt-0.5 max-w-[9rem] text-[11px] leading-tight text-white/60">
                      {page.stats[0].label}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* ==================================================== COUNTDOWN */}
        {page.starts_at && (
          <div className="relative border-t border-white/10 bg-navy-900/45 backdrop-blur">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-7 px-5 py-9 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
              <div className="flex flex-col items-center gap-4 lg:flex-row lg:gap-7">
                <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gold-400 lg:text-left">
                  Doors open in
                </p>
                <Countdown startsAt={page.starts_at} endsAt={page.ends_at} />
              </div>
              <div className="text-center text-sm text-white/70 lg:text-right">
                <p className="font-semibold text-white">
                  <LocalDate iso={page.starts_at} />
                </p>
                {page.location && <p className="mt-1">{page.location}</p>}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ======================================================== OVERVIEW */}
      {(page.overview || page.stats.length > 0) && (
        <section className="border-b border-navy-100 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              {page.overview && (
                <Reveal>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                    The opportunity
                  </p>
                  <h2 className="text-3xl font-bold sm:text-4xl">
                    Why this session, and why now
                  </h2>
                  <div className="mt-6 space-y-4">
                    {paragraphs(page.overview).map((text) => (
                      <p key={text.slice(0, 40)} className="text-lg leading-relaxed text-navy-700">
                        {text}
                      </p>
                    ))}
                  </div>
                </Reveal>
              )}

              {page.stats.length > 0 && (
                <Reveal delay={100}>
                  <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                    {page.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-navy-100 bg-navy-50/60 p-6"
                      >
                        <p className="font-serif text-3xl font-bold text-navy-900">
                          {stat.value}
                        </p>
                        <p className="mt-1.5 text-sm leading-snug text-navy-700">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== OUTCOMES */}
      {page.outcomes.length > 0 && (
        <section className="bg-navy-50/70 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Take-aways
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">What you will walk away with</h2>
            </Reveal>

            <div className="mt-12 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {page.outcomes.map((outcome, i) => (
                <Reveal key={outcome} delay={i * 60}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_1px_2px_rgba(0,31,94,0.05)] transition hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-lg">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-500 text-navy-900">
                      {icons.check}
                    </span>
                    <p className="text-base font-medium leading-relaxed text-navy-800">
                      {outcome}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================= BENEFITS */}
      {page.benefits.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Why attend
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Four reasons to clear your calendar
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {page.benefits.map((benefit, i) => (
                <Reveal key={benefit.title} delay={i * 80}>
                  <article className="group h-full rounded-3xl border border-navy-100 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy-900 font-serif text-lg font-bold text-gold-400 transition group-hover:bg-gold-500 group-hover:text-navy-900">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 text-xl font-bold">{benefit.title}</h3>
                    <p className="mt-3 leading-relaxed text-navy-700">{benefit.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================== SPEAKER */}
      {(page.speaker_bio || page.speaker_credentials.length > 0) && (
        <section className="lp-hero-bg lp-grid relative overflow-hidden py-20 text-white sm:py-24">
          <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <Reveal>
                <div className="relative mx-auto max-w-xs lg:max-w-none">
                  <div
                    className="absolute -bottom-3 -left-3 h-full w-full rounded-[2rem] bg-gold-500/20"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                    <Portrait page={page} />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  Your host
                </p>
                {page.speaker_name && (
                  <h2 className="text-3xl font-bold text-white sm:text-4xl">
                    {page.speaker_name}
                  </h2>
                )}
                {page.speaker_title && (
                  <p className="mt-3 max-w-2xl leading-relaxed text-gold-400/90">
                    {page.speaker_title}
                  </p>
                )}

                {page.speaker_bio && (
                  <div className="mt-7 space-y-4">
                    {paragraphs(page.speaker_bio).map((text) => (
                      <p key={text.slice(0, 40)} className="leading-relaxed text-white/70">
                        {text}
                      </p>
                    ))}
                  </div>
                )}

                {page.speaker_credentials.length > 0 && (
                  <ul className="mt-8 flex flex-wrap gap-2.5">
                    {page.speaker_credentials.map((credential) => (
                      <li
                        key={credential}
                        className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/80 backdrop-blur"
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
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Run of show
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">How the session flows</h2>
            </Reveal>

            <ol className="mt-12 space-y-2">
              {page.agenda.map((item, i) => (
                <Reveal key={`${item.time}-${item.title}`} delay={i * 70}>
                  <li className="relative flex gap-6 rounded-2xl p-5 transition hover:bg-navy-50/70">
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
        <section className="bg-navy-50/70 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <Reveal>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                  Who it is for
                </p>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Built for people who are ready to move
                </h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  If you see yourself on this list, this session was written with you in mind.
                </p>
                <CtaButton page={page} size="md" className="mt-7" />
              </Reveal>

              <Reveal delay={100}>
                <ul className="grid gap-3">
                  {page.audience.map((group) => (
                    <li
                      key={group}
                      className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-5 py-4"
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-400">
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
                Everything you might be wondering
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
      <section className="lp-hero-bg lp-grid relative overflow-hidden py-20 text-white sm:py-24">
        <div className="relative mx-auto w-full max-w-3xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            {page.price_label && (
              <p className="mb-5 inline-flex rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                {page.price_label}
              </p>
            )}
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Your seat is waiting.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/70">
              {page.summary ??
                "Register now and we will send you the joining link, reminders and the session resources."}
            </p>

            {page.starts_at && (
              <div className="mt-10 flex justify-center">
                <Countdown startsAt={page.starts_at} endsAt={page.ends_at} />
              </div>
            )}

            <div className="mt-10 flex flex-col items-center gap-3">
              <CtaButton page={page} />
              {page.cta_note && (
                <p className="text-xs font-medium text-white/50">{page.cta_note}</p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================== FOOTER */}
      {/* Minimal by design — a campaign page should not offer 30 ways to leave. */}
      <footer className="bg-navy-900 py-10 text-white/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 px-5 text-sm sm:px-6 lg:flex-row lg:px-8">
          <p className="text-center lg:text-left">
            © {year} {site.name}. {site.motto}.
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Legal">
            <Link href="/" className="hover:text-white">
              Main site
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
          </nav>
        </div>
      </footer>

      {/* Sticky CTA so the ask is never more than a thumb away on mobile. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-100 bg-white/95 p-3 backdrop-blur lg:hidden">
        <CtaButton page={page} size="md" className="w-full" />
      </div>
    </div>
  );
}
