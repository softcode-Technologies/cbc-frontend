"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { getToken } from "@/lib/auth";
import { getCourseAuthed, type Course } from "@/lib/courses";
import { completeCourse } from "@/lib/certificates";

export default function CoursePage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [certNumber, setCertNumber] = useState<string | null>(null);
  const [completing, setCompleting] = useState(false);

  async function onComplete() {
    setCompleting(true);
    try {
      const number = await completeCourse(slug);
      setCertNumber(number);
    } catch {
      /* ignore — button stays available to retry */
    } finally {
      setCompleting(false);
    }
  }

  useEffect(() => {
    if (!getToken()) {
      router.replace(`/login?redirect=/learn/${slug}`);
      return;
    }
    getCourseAuthed(slug)
      .then((c) => {
        setCourse(c);
        setStatus("ready");
      })
      .catch((e) => {
        if (e instanceof Error && e.message === "unauthorized") {
          router.replace(`/login?redirect=/learn/${slug}`);
        } else {
          setStatus("error");
        }
      });
  }, [slug, router]);

  if (status === "loading") {
    return <Container className="py-28 text-center text-navy-600">Loading course…</Container>;
  }
  if (status === "error" || !course) {
    return (
      <Container className="py-28 text-center">
        <p className="text-navy-700">Sorry, we couldn&apos;t load this course.</p>
        <Link href="/learn" className="mt-4 inline-block font-semibold text-gold-600">
          ← Back to catalogue
        </Link>
      </Container>
    );
  }

  const lessons = course.lessons ?? [];
  const lesson = lessons[active];

  return (
    <>
      <PageHero eyebrow={course.category ?? "Course"} title={course.title} />
      <section className="py-12">
        <Container className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Lesson list */}
          <nav aria-label="Lessons" className="h-fit rounded-2xl border border-navy-100 bg-white p-3">
            <p className="px-2 py-1 text-xs font-semibold uppercase tracking-widest text-navy-500">
              Lessons
            </p>
            <ol className="mt-1 space-y-1">
              {lessons.map((l, i) => (
                <li key={l.slug}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm ${
                      i === active
                        ? "bg-navy-50 font-semibold text-navy-900"
                        : "text-navy-700 hover:bg-navy-50"
                    }`}
                  >
                    <span className="text-gold-600">{i + 1}.</span> {l.title}
                    {l.duration && (
                      <span className="block text-xs text-navy-500">{l.duration}</span>
                    )}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          {/* Lesson content */}
          <article>
            {lesson ? (
              <>
                <h2 className="text-2xl font-bold">{lesson.title}</h2>
                {lesson.video_url && (
                  <div className="mt-4 aspect-video overflow-hidden rounded-xl bg-navy-900">
                    <iframe
                      src={lesson.video_url}
                      title={lesson.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
                <div className="prose-kwla mt-6 max-w-prose">
                  {(lesson.body ?? "").split("\n\n").map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="mt-8 flex justify-between">
                  <button
                    type="button"
                    disabled={active === 0}
                    onClick={() => setActive((a) => Math.max(0, a - 1))}
                    className="rounded-md border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-700 disabled:opacity-40"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    disabled={active >= lessons.length - 1}
                    onClick={() => setActive((a) => Math.min(lessons.length - 1, a + 1))}
                    className="rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white disabled:opacity-40"
                  >
                    Next lesson →
                  </button>
                </div>
              </>
            ) : (
              <p className="text-navy-600">This course has no lessons yet.</p>
            )}
            <div className="mt-10 rounded-2xl border border-navy-100 bg-navy-50 p-6">
              {certNumber ? (
                <p className="text-sm font-semibold text-navy-800">
                  🎓 Course complete! Your certificate is ready —{" "}
                  <Link href="/certificates" className="text-gold-600 underline">
                    view it here
                  </Link>
                  .
                </p>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-navy-700">
                    Finished all lessons? Mark this course complete to earn your
                    certificate.
                  </p>
                  <button
                    type="button"
                    onClick={onComplete}
                    disabled={completing}
                    className="rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white disabled:opacity-60"
                  >
                    {completing ? "Issuing…" : "Mark course complete"}
                  </button>
                </div>
              )}
            </div>

            <Link href="/learn" className="mt-6 inline-block text-sm font-semibold text-gold-600">
              ← All courses
            </Link>
          </article>
        </Container>
      </section>
    </>
  );
}
