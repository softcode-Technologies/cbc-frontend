import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { LocalDate } from "@/components/LocalDate";
import { getEvents, type KwlaEvent } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events & Seminars",
  description:
    "Upcoming and past Career Business Masterclass seminars, with registration for online, in-person, and hybrid sessions.",
};

function EventCard({ event }: { event: KwlaEvent }) {
  return (
    <article className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-gold-50 px-3 py-1 text-xs font-semibold text-gold-600">
          {event.mode}
        </span>
        <span className="text-sm text-navy-600">
          <LocalDate iso={event.date} />
        </span>
      </div>
      <h2 className="mt-3 text-xl font-bold">{event.title}</h2>
      <p className="mt-1 text-sm text-navy-600">{event.location}</p>
      <p className="mt-3 text-sm text-navy-700">{event.summary}</p>
      {event.status === "upcoming" && (
        <Button href={`/events/register?event=${event.slug}`} className="mt-5">
          Register
        </Button>
      )}
    </article>
  );
}

export default async function EventsPage() {
  const events = await getEvents();
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Seminars & gatherings"
        intro="Times shown in your local timezone. Join us online or in person."
      />

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold">Upcoming</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {upcoming.length > 0 ? (
              upcoming.map((e) => <EventCard key={e.slug} event={e} />)
            ) : (
              <p className="text-navy-600">
                No upcoming events scheduled yet — join the newsletter to be the
                first to know.
              </p>
            )}
          </div>

          {past.length > 0 && (
            <>
              <h2 className="mt-16 text-2xl font-bold">Past events</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {past.map((e) => (
                  <EventCard key={e.slug} event={e} />
                ))}
              </div>
            </>
          )}
        </Container>
      </section>
    </>
  );
}
