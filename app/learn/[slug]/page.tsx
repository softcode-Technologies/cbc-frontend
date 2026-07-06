"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { getToken } from "@/lib/auth";
import {
  getCourseAuthed,
  setLessonComplete,
  type Course,
  type CourseProgress,
} from "@/lib/courses";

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
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace(`/login?redirect=/learn/${slug}`);
      return;
    }
    getCourseAuthed(slug)
      .then((c) => {
        setCourse(c);
        // Resume: open the first lesson that isn't complete yet.
        const lessons = c.lessons ?? [];
        const firstIncomplete = lessons.findIndex((l) => !l.completed);
        setActive(firstIncomplete === -1 ? 0 : firstIncomplete);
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

  async function onToggleLesson(lessonSlug: string, next: boolean) {
    if (!course) return;
    setSaving(true);
    try {
      const progress: CourseProgress = await setLessonComplete(slug, lessonSlug, next);
      setCourse((prev) => {
        if (!prev) return prev;
        const lessons = (prev.lessons ?? []).map((l) =>
          l.slug === lessonSlug ? { ...l, completed: next } : l
        );
        return { ...prev, lessons, progress };
      });
    } catch {
      /* leave state unchanged so the member can retry */
    } finally {
      setSaving(false);
    }
  }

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
  const progress = course.progress;
  const percent = progress?.percent ?? 0;
  const courseCompleted = progress?.course_completed ?? false;

  return (
    <>
      <PageHero eyebrow={course.category ?? "Course"} title={course.title} />
      <section className="py-12">
        <Container className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Lesson list + progress */}
          <nav aria-label="Lessons" className="h-fit rounded-2xl border border-navy-100 bg-white p-3">
            {progress && lessons.length > 0 && (
              <div className="px-2 pb-3">
                <div className="flex items-center justify-between text-xs font-medium text-navy-600">
                  <span>Your progress</span>
                  <span>{percent}%</span>
                </div>
                <div
                  className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy-100"
                  role="progressbar"
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Course progress"
                >
                  <div
                    className="h-full rounded-full bg-gold-500 transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-navy-500">
                  {progress.completed} of {progress.total} lessons complete
                </p>
              </div>
            )}
            <p className="px-2 py-1 text-xs font-semibold uppercase tracking-widest text-navy-500">
              Lessons
            </p>
            <ol className="mt-1 space-y-1">
              {lessons.map((l, i) => (
                <li key={l.slug}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`flex w-full items-start gap-2 rounded-md px-3 py-2 text-left text-sm ${
                      i === active
                        ? "bg-navy-50 font-semibold text-navy-900"
                        : "text-navy-700 hover:bg-navy-50"
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid h-4 w-4 flex-shrink-0 place-items-center rounded-full text-[10px] ${
                        l.completed
                          ? "bg-gold-500 text-navy-900"
                          : "border border-navy-200 text-transparent"
                      }`}
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span>
                      <span className="text-gold-600">{i + 1}.</span> {l.title}
                      {l.duration && (
                        <span className="block text-xs font-normal text-navy-500">
                          {l.duration}
                        </span>
                      )}
                    </span>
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

                {/* Per-lesson completion toggle */}
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onToggleLesson(lesson.slug, !lesson.completed)}
                    disabled={saving}
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold disabled:opacity-60 ${
                      lesson.completed
                        ? "border border-navy-100 text-navy-700 hover:bg-navy-50"
                        : "bg-gold-500 text-navy-900 hover:bg-gold-600 hover:text-white"
                    }`}
                  >
                    {lesson.completed ? "✓ Completed — mark as not done" : "Mark lesson complete"}
                  </button>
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

            {courseCompleted && (
              <div className="mt-10 rounded-2xl border border-gold-400 bg-gold-50 p-6">
                <p className="text-sm font-semibold text-navy-800">
                  🎓 Course complete! You&apos;ve finished every lesson and earned a
                  certificate —{" "}
                  <Link href="/certificates" className="text-gold-600 underline">
                    view your certificates
                  </Link>
                  .
                </p>
              </div>
            )}

            <Link href="/learn" className="mt-6 inline-block text-sm font-semibold text-gold-600">
              ← All courses
            </Link>
          </article>
        </Container>
      </section>
    </>
  );
}
