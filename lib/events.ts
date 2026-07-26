// Event data. Source of truth is the Laravel API (GET /api/events); the array
// below is the fallback used when NEXT_PUBLIC_API_URL is unset (e.g. before the
// backend is live). The shape mirrors the Laravel API Resource.

import { apiGet, apiConfigured, unwrap } from "./api";

export type KwlaEvent = {
  slug: string;
  title: string;
  date: string; // ISO 8601, UTC — render in the visitor's local timezone.
  location: string;
  mode: "Online" | "In-person" | "Hybrid";
  summary: string;
  status: "upcoming" | "past";
};

export const events: KwlaEvent[] = [
  {
    slug: "career-empowerment-seminar-q3",
    title: "Church Business & Career Empowerment Seminar",
    date: "2026-09-12T14:00:00Z",
    location: "Online + Main Campus Auditorium",
    mode: "Hybrid",
    summary:
      "Our flagship seminar across all five tracks — entrepreneurship, finance, career, technology, and professional development.",
    status: "upcoming",
  },
  {
    slug: "financial-stewardship-masterclass",
    title: "Financial Stewardship Masterclass",
    date: "2026-10-04T16:00:00Z",
    location: "Online (Zoom)",
    mode: "Online",
    summary:
      "A focused session on budgeting, debt freedom, and Kingdom principles of prosperity.",
    status: "upcoming",
  },
  {
    slug: "launch-conference-2026",
    title: "Career Business Masterclass Launch Conference",
    date: "2026-03-22T10:00:00Z",
    location: "Main Campus Auditorium",
    mode: "In-person",
    summary:
      "The inaugural gathering that birthed the Academy's vision for empowered believers.",
    status: "past",
  },
];

// Fetch events from the Laravel API, falling back to the sample data above.
export async function getEvents(): Promise<KwlaEvent[]> {
  if (!apiConfigured) return events;
  try {
    return unwrap(await apiGet<KwlaEvent[] | { data: KwlaEvent[] }>("/api/events"));
  } catch {
    return events; // backend unreachable — degrade gracefully
  }
}
