import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { getMentors } from "@/lib/mentors";
import { RequestMentorButton } from "@/components/RequestMentorButton";

export const metadata: Metadata = {
  title: "Mentors & Speakers",
  description:
    "Meet the experienced professionals and business leaders who mentor and speak at Career Business Masterclass.",
};

export default async function MentorsPage() {
  const mentors = await getMentors();
  return (
    <>
      <PageHero
        eyebrow="Mentors & Speakers"
        title="Learn from those who've done it"
        intro="Our mentors are experienced professionals and business leaders committed to raising the next generation."
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.map((m) => (
              <article
                key={m.slug}
                className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm"
              >
                {m.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.photo_url}
                    alt={m.name}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-16 w-16 rounded-full bg-navy-100" aria-hidden="true" />
                )}
                <h2 className="mt-4 text-lg font-bold">{m.name}</h2>
                <p className="text-sm text-gold-600">{m.role}</p>
                <p className="mt-3 line-clamp-4 text-sm text-navy-700">{m.bio}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {m.expertise.map((x) => (
                    <li
                      key={x}
                      className="rounded-full bg-navy-50 px-3 py-1 text-xs text-navy-700"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
                <RequestMentorButton mentorSlug={m.slug} />
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-navy-50 p-8 text-center">
            <h2 className="text-xl font-bold">Want to mentor?</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-navy-700">
              Share your experience and help raise empowered believers. We&apos;d
              love to hear from you.
            </p>
            <Button href="/get-involved#partner" variant="secondary" className="mt-4">
              Become a mentor
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
