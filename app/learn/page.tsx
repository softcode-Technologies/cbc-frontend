import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { getCourses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Learning Portal",
  description:
    "Courses across all five tracks — entrepreneurship, finance, career, technology, and professional development. Sign in to start learning.",
};

export default async function LearnPage() {
  const courses = await getCourses();

  return (
    <>
      <PageHero
        eyebrow="Learning portal"
        title="Grow at your own pace"
        intro="Courses across all five tracks. Browse the catalogue below — sign in as a member to start any course."
      />

      <section className="py-16">
        <Container>
          {courses.length === 0 ? (
            <p className="text-navy-600">No courses published yet — check back soon.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Link
                  key={course.slug}
                  href={`/learn/${course.slug}`}
                  className="group flex flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition hover:border-gold-400 hover:shadow-md"
                >
                  <div className="flex items-center gap-2 text-xs">
                    {course.category && (
                      <span className="font-semibold uppercase tracking-widest text-gold-600">
                        {course.category}
                      </span>
                    )}
                    {course.level && (
                      <span className="rounded-full bg-navy-50 px-2 py-0.5 text-navy-600">
                        {course.level}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 text-lg font-bold group-hover:text-gold-600">
                    {course.title}
                  </h2>
                  {course.summary && (
                    <p className="mt-2 flex-1 text-sm text-navy-700">{course.summary}</p>
                  )}
                  <p className="mt-4 text-sm font-semibold text-gold-600">
                    {course.lessons_count ?? 0} lesson
                    {course.lessons_count === 1 ? "" : "s"} · Start →
                  </p>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
