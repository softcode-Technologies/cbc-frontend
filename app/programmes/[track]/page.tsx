import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { tracks, getTrack } from "@/lib/programmes";

export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { track: string };
}): Metadata {
  const track = getTrack(params.track);
  if (!track) return { title: "Programme not found" };
  return { title: track.title, description: track.summary };
}

export default function TrackPage({ params }: { params: { track: string } }) {
  const track = getTrack(params.track);
  if (!track) notFound();

  return (
    <>
      <PageHero eyebrow="Programme track" title={track.title} intro={track.summary} />

      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <p className="text-lg font-medium text-gold-600">{track.tagline}</p>
            <h2 className="mt-8 text-xl font-bold">What this track covers</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {track.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-3 rounded-lg border border-navy-100 p-4"
                >
                  <span className="mt-0.5 text-gold-500" aria-hidden="true">✓</span>
                  <span className="text-sm text-navy-700">{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-2xl bg-navy-50 p-6">
            <h2 className="text-lg font-bold">Ready to grow?</h2>
            <p className="mt-2 text-sm text-navy-700">
              Join the next seminar to learn this track live, with mentorship and
              community.
            </p>
            <Button href="/events" variant="secondary" className="mt-4 w-full">
              Register for the seminar
            </Button>
            <Link
              href="/programmes"
              className="mt-4 block text-center text-sm font-semibold text-gold-600 hover:text-gold-500"
            >
              ← All programmes
            </Link>
          </aside>
        </Container>
      </section>
    </>
  );
}
