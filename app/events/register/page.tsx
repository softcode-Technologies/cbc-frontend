import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SimpleForm } from "@/components/SimpleForm";
import { getEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: "Register",
  description: "Register for an upcoming Career Business Masterclass seminar.",
};

export default async function RegisterPage() {
  const events = await getEvents();
  const upcomingTitles = events
    .filter((e) => e.status === "upcoming")
    .map((e) => e.title);

  return (
    <>
      <PageHero
        eyebrow="Registration"
        title="Reserve your place"
        intro="Tell us a little about you and we'll send your joining details."
      />
      <section className="py-16">
        <Container className="max-w-xl">
          <SimpleForm
            endpoint="/api/registrations"
            submitLabel="Complete registration"
            successMessage="You're registered! Check your email for joining details."
            fields={[
              { name: "fullName", label: "Full name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone / WhatsApp", type: "tel" },
              {
                name: "event",
                label: "Which seminar?",
                type: "select",
                required: true,
                options: upcomingTitles,
              },
              {
                name: "audience",
                label: "Which best describes you?",
                type: "select",
                options: [
                  "Student / youth",
                  "Graduate / job seeker",
                  "Working professional",
                  "Entrepreneur / business owner",
                  "Mentor / speaker",
                  "Partner / sponsor",
                ],
              },
            ]}
          />
        </Container>
      </section>
    </>
  );
}
