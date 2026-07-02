// Testimonials. Source of truth is the Laravel API (GET /api/testimonials);
// falls back to sample data when NEXT_PUBLIC_API_URL is unset.

import { apiGet, apiConfigured, unwrap } from "./api";

export type Testimonial = {
  name: string;
  role: string | null;
  quote: string;
};

const sampleTestimonials: Testimonial[] = [
  {
    name: "Testimonial Name",
    role: "Entrepreneur",
    quote:
      "The seminar reshaped how I think about business and stewardship. Replace this placeholder with a real story before launch.",
  },
  {
    name: "Testimonial Name",
    role: "Graduate & Job Seeker",
    quote:
      "The career sessions gave me the confidence and tools to land my first role. Add an authentic testimonial here.",
  },
];

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!apiConfigured) return sampleTestimonials;
  try {
    return unwrap(
      await apiGet<Testimonial[] | { data: Testimonial[] }>("/api/testimonials")
    );
  } catch {
    return sampleTestimonials;
  }
}
