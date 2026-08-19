// Marketing/campaign landing pages. Source of truth is the Laravel API
// (GET /api/landing-pages/{slug}, managed under admin → Landing pages); the
// sample below is the fallback used when NEXT_PUBLIC_API_URL is unset, so the
// site still builds standalone. Shape mirrors LandingPageResource.

import { apiGet, apiConfigured, unwrap } from "./api";

export type LandingStat = { value: string; label: string };
export type LandingBenefit = { title: string; description: string };
export type LandingAgendaItem = { time: string; title: string; description?: string };
export type LandingFaq = { question: string; answer: string };

export type LandingPage = {
  slug: string;
  eyebrow: string | null;
  title: string;
  subtitle: string | null;
  summary: string | null;
  hero_image_url: string | null;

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

  overview: string | null;
  stats: LandingStat[];
  outcomes: string[];
  benefits: LandingBenefit[];
  audience: string[];
  agenda: LandingAgendaItem[];
  faqs: LandingFaq[];

  cta_label: string;
  cta_href: string;
  cta_note: string | null;

  meta_title: string | null;
  meta_description: string | null;
};

// Mirrors database/seeders/LandingPageSeeder.php — kept in sync so the page
// looks the same with or without the backend.
const sampleLanding: LandingPage = {
  slug: "career-business-masterclass",
  eyebrow: "Free live masterclass",
  title: "Career & Business Masterclass",
  subtitle:
    "Build a career that lasts. Grow a business that scales. Steward wealth that outlives you.",
  summary:
    "A practical, faith-grounded session for professionals, graduates and business owners who are ready to move from where they are to where God is calling them — with the strategy, skills and network to get there.",
  hero_image_url: null,

  // Fallback only — the live date always comes from the admin panel.
  starts_at: "2026-09-12T17:00:00Z",
  ends_at: "2026-09-12T19:00:00Z",
  mode: "Online",
  location: "Live on Zoom · joining link sent on registration",
  price_label: "Free to attend",

  speaker_name: "Dr Nathaniel Babajide, SFHEA",
  speaker_title:
    "Energy Economist, Business Strategist & Academic Leader · Lecturer in Energy Economics and Sustainability, Robert Gordon University",
  speaker_photo_url: null,
  speaker_bio:
    "Dr Nathaniel Babajide is a scholar and practitioner in Energy Economics, Business Strategy and Sustainable Development, known for bridging academia, business and innovation. Over more than a decade he has taught, researched and consulted across leading UK and international universities, and has mentored hundreds of students.\n\nHe is passionate about mentorship, leadership development and faith-driven empowerment, and has devoted this masterclass to helping believers turn preparation into opportunity.",
  speaker_credentials: [
    "PhD, Energy Economics & Policy — University of Dundee",
    "MBA — Oil, Gas & Renewable Energy Management",
    "Doctor of Theology — Northwestern Christian University",
    "Senior Fellow, Higher Education Academy (SFHEA)",
  ],

  overview:
    "Most people do not lose out for lack of talent. They lose out for lack of a plan — no clear positioning, no financial system, and no room of people who can open doors.\n\nThis masterclass closes that gap. In two focused hours you will get the same frameworks Dr Nathaniel uses with postgraduate students, consulting clients and mentees.",
  stats: [
    { value: "2 hours", label: "Live teaching + open Q&A" },
    { value: "5 tracks", label: "Career, business, finance, tech, leadership" },
    { value: "100%", label: "Free — no card required" },
  ],
  outcomes: [
    "Position yourself for the roles and contracts that are actually growing",
    "Turn a business idea into a validated, revenue-earning model",
    "Build a personal financial system: budget, buffer, invest, give",
    "Use AI and future skills to stay employable in the next decade",
    "Lead with integrity and influence in the workplace and marketplace",
    "Build the network and mentorship that shortens every other step",
  ],
  benefits: [
    {
      title: "Frameworks you can use on Monday",
      description:
        "No theory for its own sake. Every segment ends with a tool, checklist or template you can apply immediately.",
    },
    {
      title: "Direct access to Dr Nathaniel",
      description:
        "A live, unscripted Q&A where you can put your own situation in front of an international academic and business strategist.",
    },
    {
      title: "A room worth being in",
      description:
        "Meet professionals, founders and graduates on the same journey — the relationships often outlast the session itself.",
    },
    {
      title: "A pathway, not a one-off",
      description:
        "Attendees get first access to the mentorship programme, the learning portal and upcoming empowerment seminars.",
    },
  ],
  audience: [
    "Professionals seeking their next role or promotion",
    "Business owners and aspiring entrepreneurs",
    "Graduates and early-career job seekers",
    "Church leaders building empowerment programmes",
    "Anyone rebuilding after a career or business setback",
  ],
  agenda: [
    {
      time: "Segment 1",
      title: "The market has changed — and so must your positioning",
      description:
        "Where the opportunities are moving, and how to make yourself the obvious choice for them.",
    },
    {
      time: "Segment 2",
      title: "From idea to income",
      description:
        "Validating a business model, pricing with confidence, and surviving the first three years.",
    },
    {
      time: "Segment 3",
      title: "Money that works for you",
      description:
        "A simple, repeatable financial system — stewardship, savings, investing and giving.",
    },
    {
      time: "Segment 4",
      title: "Live Q&A",
      description: "Bring your real questions. Nothing is off the table.",
    },
  ],
  faqs: [
    {
      question: "Is it really free?",
      answer:
        "Yes. The masterclass is free to attend — registration simply reserves your seat and lets us send you the joining link and materials.",
    },
    {
      question: "What if I cannot make the live session?",
      answer:
        "Register anyway. Everyone who registers receives the replay and the session resources by email.",
    },
    {
      question: "Do I need a business already?",
      answer:
        "No. The session serves employees, job seekers and business owners alike — each segment has a track for where you are now.",
    },
    {
      question: "How do I join on the day?",
      answer:
        "You will receive the Zoom link by email as soon as you register, plus reminders in the days before the session.",
    },
  ],

  cta_label: "Reserve your free seat",
  cta_href: "/register",
  cta_note: "Takes 30 seconds · No card required · Replay included",

  meta_title: "Career & Business Masterclass with Dr Nathaniel Babajide",
  meta_description:
    "A free live masterclass for professionals, graduates and business owners: positioning, business growth, and financial stewardship — with a live Q&A.",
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
