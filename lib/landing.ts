// Marketing/campaign landing pages. Source of truth is the Laravel API
// (GET /api/landing-pages/{slug}, managed under admin → Landing pages); the
// sample below is the fallback used when NEXT_PUBLIC_API_URL is unset, so the
// site still builds standalone. Shape mirrors LandingPageResource.

import { apiGet, apiConfigured, unwrap } from "./api";

export type LandingStat = { value: string; label: string };
export type LandingBenefit = { title: string; description: string };
export type LandingAgendaItem = { time: string; title: string; description?: string };
export type LandingFaq = { question: string; answer: string };
export type LandingStory = { name: string; headline?: string; body: string };

export type LandingPage = {
  slug: string;
  eyebrow: string | null;
  title: string;
  subtitle: string | null;
  summary: string | null;
  hero_image_url: string | null;

  pain_heading: string | null;
  pain_intro: string | null;
  pain_points: string[];

  starts_at: string | null; // ISO 8601, UTC
  ends_at: string | null;
  mode: string | null;
  location: string | null;
  price_label: string | null;

  speaker_name: string | null;
  speaker_title: string | null;
  speaker_photo_url: string | null;
  speaker_bio: string | null;
  speaker_credentials: string[];

  overview_heading: string | null;
  overview: string | null;
  stats: LandingStat[];

  benefits_heading: string | null;
  benefits_intro: string | null;
  benefits: LandingBenefit[];

  stories_heading: string | null;
  stories: LandingStory[];
  stories_conclusion: string | null;

  outcomes_heading: string | null;
  outcomes_intro: string | null;
  outcomes: string[];

  agenda_heading: string | null;
  agenda: LandingAgendaItem[];

  audience_heading: string | null;
  audience: string[];

  faqs_heading: string | null;
  faqs: LandingFaq[];

  cta_label: string;
  cta_href: string;
  cta_note: string | null;
  closing_heading: string | null;
  closing_body: string | null;

  meta_title: string | null;
  meta_description: string | null;
};

// Mirrors database/seeders/LandingPageSeeder.php — kept in sync so the page
// looks the same with or without the backend.
const sampleLanding: LandingPage = {
  slug: "career-business-masterclass",
  eyebrow: "In person · Saturday 29 August",
  title: "Career & Business Masterclass",
  subtitle:
    "Where ideas become opportunities, careers gain direction, and connections create possibilities.",
  summary:
    "You have the idea. You have the ambition. You know you’re capable of more. But sometimes, knowing you can do more isn’t the same as knowing what to do next.",
  hero_image_url: null,

  pain_heading: "Maybe this sounds familiar",
  pain_intro:
    "Knowing you’re capable of more isn’t the same as knowing what to do next.",
  pain_points: [
    "Maybe you’ve been sitting on a business idea for months, wondering if it will actually work.",
    "Maybe you’ve sent out countless CVs but still aren’t getting the opportunities you deserve.",
    "Maybe you’re doing well in your career but feel stuck, unsure of your next move.",
    "Or perhaps you simply need the right person, advice or conversation to help you see things differently.",
  ],

  // Fallback only — the live date always comes from the admin panel.
  starts_at: "2026-08-29T09:00:00Z",
  ends_at: "2026-08-29T15:00:00Z",
  mode: "In-person",
  location: "Venue address sent to you on registration",
  price_label: null,

  speaker_name: "Dr Nathaniel Babajide, SFHEA",
  speaker_title:
    "Energy Economist, Business Strategist & Academic Leader · Lecturer in Energy Economics and Sustainability, Robert Gordon University",
  speaker_photo_url: null,
  speaker_bio:
    "Dr Nathaniel Babajide is a scholar and practitioner in Energy Economics, Business Strategy and Sustainable Development, known for bridging academia, business and innovation. Over more than a decade he has taught, researched and consulted across leading UK and international universities, and has mentored hundreds of undergraduate, master’s and doctoral students.\n\nHe has spent his career helping people turn preparation into opportunity — challenging ideas until they hold up, and helping people see the next step they couldn’t see on their own.\n\nThis seminar is that same conversation, in one room, for one day.",
  speaker_credentials: [
    "PhD, Energy Economics & Policy — University of Dundee",
    "MBA — Oil, Gas & Renewable Energy Management",
    "Doctor of Theology — Northwestern Christian University",
    "Senior Fellow, Higher Education Academy (SFHEA)",
  ],

  overview_heading: 'From "I have an idea" to "I know my next step."',
  overview:
    "That’s where this seminar comes in.\n\nThe Career & Business Seminar is designed to give you more than information. It’s an opportunity to gain clarity, confidence, connections and practical direction to help you take your next step.",
  stats: [
    { value: "One day", label: "Clarity, direction and connections" },
    { value: "In person", label: "Real conversations, in a real room" },
    { value: "Limited seats", label: "Register early to reserve yours" },
  ],

  benefits_heading: "By the end of the day, you could leave with",
  benefits_intro: null,
  benefits: [
    {
      title: "A clearer business direction",
      description:
        "Turn an idea in your head into something you can begin to explore, test and develop.",
    },
    {
      title: "A stronger career position",
      description:
        "Understand how to present your skills, improve your CV and position yourself for better opportunities.",
    },
    {
      title: "Practical advice you can actually use",
      description:
        "Get insights from people with experience instead of trying to figure everything out alone.",
    },
    {
      title: "New connections and opportunities",
      description:
        "Meet people who could become your next collaborator, employer, client, mentor or business partner.",
    },
    {
      title: "Greater confidence about what comes next",
      description:
        "Replace uncertainty with a clearer understanding of your options and your next move.",
    },
  ],

  stories_heading: "A story that might sound familiar…",
  stories: [
    {
      name: "Meet Debby",
      headline: "The idea that never left the notebook",
      body: 'Debby has had a business idea for almost two years. Every few months, she tells herself: “This year, I’m finally going to start.”\n\nShe talks about it with friends. She watches videos. She researches the market. She even has a name for the business.\n\nBut there is always another question. Is the idea actually good? How do I start? What if I fail? Where will the money come from? Who can I talk to?\n\nSo the idea remains exactly where it started — in her head.',
    },
    {
      name: "Meet Femi",
      headline: "The CV that keeps coming back unanswered",
      body: 'Femi has a degree, experience and a good CV. He knows he wants a better job, but he isn’t sure how to position himself.\n\nHe applies for roles. No response. He applies again. Another rejection.\n\nEventually, he starts wondering: “Maybe I’m just not good enough.”\n\nBut what if the problem isn’t his potential? What if he simply needs better direction, better positioning and the right connections?',
    },
  ],
  stories_conclusion:
    "Debby and Femi have different goals. But they have something in common: they don’t need more motivation. They need clarity, guidance and an opportunity to take action.\n\nAnd that’s exactly what this seminar is about.",

  outcomes_heading: "What if one day could change your next move?",
  outcomes_intro: "Imagine leaving the room with:",
  outcomes: [
    "An idea that has been challenged and improved",
    "A CV that presents your value more effectively",
    "Advice that helps you make a smarter decision",
    "A new connection that opens an unexpected door",
    "A clearer career or business direction",
    "The confidence to finally take action",
  ],

  agenda_heading: "How the day flows",
  agenda: [],

  audience_heading: "Who this day is for",
  audience: [
    "Anyone sitting on a business idea they haven’t started",
    "Job seekers who aren’t getting responses",
    "Professionals who feel stuck and unsure of the next move",
    "Early-stage business owners looking for direction",
    "Anyone who needs the right room and the right conversation",
  ],

  faqs_heading: "Before you register",
  faqs: [
    {
      question: "Is this an in-person event?",
      answer:
        "Yes — this is a physical, in-person seminar. We’re also exploring a hybrid option, and everyone who registers will be the first to know if it goes ahead.",
    },
    {
      question: "Where is it holding?",
      answer:
        "The full venue address and directions are emailed to you as soon as you register, along with reminders before the day.",
    },
    {
      question: "Do I need a business already?",
      answer:
        "No. The day serves people with an idea, people building a business, and people focused on their career. Come as you are.",
    },
    {
      question: "What should I bring?",
      answer:
        "Your questions — and anything you’re working on. A business idea, a CV, or a decision you’ve been weighing up.",
    },
  ],

  cta_label: "Reserve your seat",
  cta_href: "/register",
  cta_note: "Takes 30 seconds · Seats are limited",
  closing_heading: "Come with questions. Leave with clarity.",
  closing_body:
    "Because sometimes, you don’t need another year to figure things out. You just need the right room, the right people and the right conversation.\n\nYour next opportunity could start with one conversation.",

  meta_title: "Career & Business Masterclass — Saturday 29 August",
  meta_description:
    "Come with questions, leave with clarity. A one-day in-person seminar where ideas become opportunities, careers gain direction, and connections create possibilities.",
};

/** Slugs of every published campaign page — used for static pre-rendering. */
export async function getLandingSlugs(): Promise<string[]> {
  if (!apiConfigured) return [sampleLanding.slug];
  try {
    return unwrap(await apiGet<string[] | { data: string[] }>("/api/landing-pages"));
  } catch {
    return [sampleLanding.slug];
  }
}

/** A single campaign page, or null when it does not exist / is unpublished. */
export async function getLandingPage(slug: string): Promise<LandingPage | null> {
  if (!apiConfigured) {
    return slug === sampleLanding.slug ? sampleLanding : null;
  }
  try {
    return unwrap(
      await apiGet<LandingPage | { data: LandingPage }>(`/api/landing-pages/${slug}`)
    );
  } catch {
    // Backend unreachable — still render the flagship page rather than 404.
    return slug === sampleLanding.slug ? sampleLanding : null;
  }
}
