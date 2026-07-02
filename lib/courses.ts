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
};

export type Course = {
  slug: string;
  title: string;
  category: string | null;
  level: string | null;
  summary: string | null;
  lessons_count?: number;
  lessons?: Lesson[];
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

/** Member-only course detail — client-side (needs the Bearer token). */
export async function getCourseAuthed(slug: string): Promise<Course> {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
  const token = getToken();
  const res = await fetch(`${base}/api/courses/${slug}`, {
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error(`Failed to load course (${res.status})`);
  const json = await res.json();
  return (json.data ?? json) as Course;
}
