// Mentor/speaker profiles. Source of truth is the Laravel API
// (GET /api/mentors); the array below is the fallback when the API is unset.
// Phase 2 turns these into real accounts with mentorship matching.

import { apiGet, apiConfigured, unwrap } from "./api";

export type Mentor = {
  slug: string;
  name: string;
  photo_url?: string | null;
  role: string;
  expertise: string[];
  bio: string;
};

export const mentors: Mentor[] = [
  {
    slug: "sample-business-leader",
    name: "Mentor Name",
    role: "Founder & CEO, [Company]",
    expertise: ["Entrepreneurship", "Scaling", "Strategy"],
    bio: "Add a short, authentic bio. Mentor profiles build trust with external partners — replace this placeholder before launch.",
  },
  {
    slug: "sample-finance-coach",
    name: "Mentor Name",
    role: "Financial Coach & Investment Advisor",
    expertise: ["Personal Finance", "Investing", "Wealth Creation"],
    bio: "Add a short, authentic bio describing experience and the kind of mentees this mentor can help.",
  },
  {
    slug: "sample-career-mentor",
    name: "Mentor Name",
    role: "HR Director & Career Coach",
    expertise: ["Career Development", "Leadership", "Interviewing"],
    bio: "Add a short, authentic bio. Aim for credibility with both members and prospective sponsors.",
  },
];

// Fetch mentors from the Laravel API, falling back to the sample data above.
export async function getMentors(): Promise<Mentor[]> {
  if (!apiConfigured) return mentors;
  try {
    return unwrap(await apiGet<Mentor[] | { data: Mentor[] }>("/api/mentors"));
  } catch {
    return mentors;
  }
}
