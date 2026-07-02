// The 5 programme tracks from the brief. Each renders its own page at
// /programmes/[slug]. In Phase 2 these map to course catalogues in the
// learning portal — keep slugs stable.

export type Track = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  topics: string[];
};

export const tracks: Track[] = [
  {
    slug: "entrepreneurship-and-business",
    title: "Entrepreneurship & Business",
    tagline: "From God-given idea to thriving enterprise.",
    summary:
      "Practical foundations for starting, running, and scaling a business with excellence and integrity.",
    topics: [
      "Starting a Business",
      "Business Planning and Strategy",
      "Marketing and Branding",
      "Digital Business Opportunities",
      "Business Growth and Scaling",
      "Customer Relationship Management",
    ],
  },
  {
    slug: "financial-empowerment",
    title: "Financial Empowerment",
    tagline: "Steward resources wisely; build lasting wealth.",
    summary:
      "Personal finance and Kingdom principles of prosperity that turn income into stability and generational impact.",
    topics: [
      "Personal Financial Management",
      "Budgeting and Saving",
      "Investments and Wealth Creation",
      "Retirement Planning",
      "Debt Management",
      "Kingdom Principles of Prosperity",
    ],
  },
  {
    slug: "career-development",
    title: "Career Development",
    tagline: "Stand out, get hired, and lead with excellence.",
    summary:
      "The job-ready skills and personal brand that open doors and accelerate progression in the workplace.",
    topics: [
      "CV/Resume Writing",
      "Interview Preparation",
      "LinkedIn and Personal Branding",
      "Career Planning and Progression",
      "Leadership Skills",
      "Workplace Excellence",
    ],
  },
  {
    slug: "technology-and-future-skills",
    title: "Technology & Future Skills",
    tagline: "Be ready for the future of work.",
    summary:
      "The emerging digital skills that create new income streams and keep believers relevant in a changing economy.",
    topics: [
      "Artificial Intelligence (AI)",
      "Digital Transformation",
      "Data Analytics",
      "Technology Entrepreneurship",
      "Remote Working Opportunities",
      "Emerging Career Trends",
    ],
  },
  {
    slug: "professional-development",
    title: "Professional Development",
    tagline: "The soft skills that multiply every other skill.",
    summary:
      "Communication, project management, and productivity habits that turn competence into influence.",
    topics: [
      "Project Management",
      "Communication Skills",
      "Networking",
      "Negotiation Skills",
      "Time Management",
      "Productivity Enhancement",
    ],
  },
];

export function getTrack(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug);
}
