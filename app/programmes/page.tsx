import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { tracks } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Five programme tracks — entrepreneurship, financial empowerment, career development, technology, and professional development.",
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title="What you'll learn"
        intro="The seminar spans five tracks. Each one pairs practical, in-demand skills with biblical principles for stewardship and excellence."
      />

      <section className="py-16">
        <Container className="grid gap-6 lg:grid-cols-2">
          {tracks.map((track) => (
            <Link
              key={track.slug}
              href={`/programmes/${track.slug}`}
              className="group rounded-2xl border border-navy-100 bg-white p-7 shadow-sm transition hover:border-gold-400 hover:shadow-md"
            >
              <h2 className="text-xl font-bold group-hover:text-gold-600">
                {track.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-gold-600">
                {track.tagline}
              </p>
              <p className="mt-3 text-sm text-navy-700">{track.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {track.topics.slice(0, 4).map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full bg-navy-50 px-3 py-1 text-xs text-navy-700"
                  >
                    {topic}
                  </li>
                ))}
                {track.topics.length > 4 && (
                  <li className="rounded-full bg-navy-50 px-3 py-1 text-xs text-navy-600">
                    +{track.topics.length - 4} more
                  </li>
                )}
              </ul>
            </Link>
          ))}
        </Container>
      </section>
    </>
  );
}
