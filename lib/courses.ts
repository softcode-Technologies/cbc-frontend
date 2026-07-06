// Learning portal. Catalogue (GET /api/courses) is public; full course content
// (GET /api/courses/{slug}) is member-only and fetched client-side with the
// member's Bearer token (see lib/auth.ts).

import { apiGet, apiConfigured, unwrap } from "./api";
import { getToken } from "./auth";

export type Lesson = {
  slug: string;
  title: string;
  body: string | null;
  video_url: string | null;
  duration: string | null;
  completed?: boolean;
};

export type CourseProgress = {
  total: number;
  completed: number;
  percent: number;
  course_completed: boolean;
  certificate_number?: string | null;
};

export type Course = {
  slug: string;
  title: string;
  category: string | null;
  level: string | null;
  summary: string | null;
  lessons_count?: number;
  lessons?: Lesson[];
  progress?: CourseProgress;
};

/** Per-course progress summary for the member dashboard (started courses). */
export type ProgressSummary = {
  slug: string;
  title: string;
  category: string | null;
  total: number;
  completed: number;
  percent: number;
  last_activity: string | null;
};

const sampleCourses: Course[] = [
  {
    slug: "sample-course",
    title: "Courses coming soon",
    category: "General",
    level: "Beginner",
    summary:
      "The learning portal is being prepared. Connect the backend to manage courses and lessons from the admin.",
    lessons_count: 0,
  },
];

/** Public catalogue (server-renderable). */
export async function getCourses(): Promise<Course[]> {
  if (!apiConfigured) return sampleCourses;
  try {
    return unwrap(await apiGet<Course[] | { data: Course[] }>("/api/courses"));
  } catch {
    return sampleCourses;
  }
}

const apiBase = () => process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

function authHeaders(extra: Record<string, string> = {}) {
  const token = getToken();
  return {
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

/** Member-only course detail — client-side (needs the Bearer token). */
export async function getCourseAuthed(slug: string): Promise<Course> {
  const res = await fetch(`${apiBase()}/api/courses/${slug}`, {
    headers: authHeaders(),
  });
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error(`Failed to load course (${res.status})`);
  const json = await res.json();
  const course = (json.data ?? json) as Course;
  // Progress rides alongside `data` on the response (see CourseController@show).
  if (json.progress) course.progress = json.progress as CourseProgress;
  return course;
}

/** Mark / unmark a single lesson complete. Returns the updated course progress. */
export async function setLessonComplete(
  courseSlug: string,
  lessonSlug: string,
  completed: boolean
): Promise<CourseProgress> {
  const res = await fetch(
    `${apiBase()}/api/courses/${courseSlug}/lessons/${lessonSlug}/complete`,
    { method: completed ? "POST" : "DELETE", headers: authHeaders() }
  );
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error(`Could not update progress (${res.status})`);
  return (await res.json()).progress as CourseProgress;
}

/** Cross-course progress for the dashboard (only courses the member started). */
export async function getProgress(): Promise<ProgressSummary[]> {
  const res = await fetch(`${apiBase()}/api/me/progress`, {
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error("unauthorized");
  return (await res.json()).data ?? [];
}
