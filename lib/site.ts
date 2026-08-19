// Central site configuration. Phase 2 (auth, member dashboard) reads brand/nav
// from here too, so keep this the single source of truth.

export const site = {
  name: "Career Business Masterclass",
  shortName: "CBM",
  programme: "Church Business and Career Empowerment Seminar",
  motto: "Building Careers, Growing Businesses, Advancing God's Kingdom",
  scripture: {
    text:
      "And let the beauty of the Lord our God be upon us: and establish thou the work of our hands upon us…",
    ref: "Psalm 90:17",
  },
  vision:
    "To raise a generation of spiritually grounded, professionally accomplished, and economically empowered believers who will influence society, create opportunities, and advance God's Kingdom through excellence in business, careers, entrepreneurship, and leadership.",
  mission:
    "To equip church members with practical skills, knowledge, mentorship, networking opportunities, and biblical principles necessary for career advancement, entrepreneurship, wealth creation, leadership development, and financial stewardship.",
  // Replace with the real domain once secured (see plan.md §11).
  url: "https://www.careerbusinesscatalyst.org",
  email: "hello@careerbusinesscatalyst.org",
  whatsapp: "+0000000000",
  socials: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    linkedin: "#",
  },
};

// `label` is the English default (used as a fallback); `key` maps to the i18n
// dictionaries under `nav.*` so the same list drives every language.
export const nav = [
  { label: "Home", href: "/", key: "home" },
  { label: "About", href: "/about", key: "about" },
  { label: "Programmes", href: "/programmes", key: "programmes" },
  { label: "Learn", href: "/learn", key: "learn" },
  { label: "Events", href: "/events", key: "events" },
  { label: "Mentors", href: "/mentors", key: "mentors" },
  { label: "Resources", href: "/resources", key: "resources" },
  { label: "Partners", href: "/partners", key: "partners" },
  { label: "Get Involved", href: "/get-involved", key: "getInvolved" },
  { label: "Contact", href: "/contact", key: "contact" },
];

// Standalone marketing/campaign pages render without the site header, footer
// or nav so nothing competes with their single call to action. Header and
// Footer both consult this, which keeps the root layout untouched (and every
// other page statically rendered).
const bareLayoutPrefixes = ["/lp"];

export function isBareLayout(pathname: string): boolean {
  return bareLayoutPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export const coreObjectives = [
  "Empower members with practical career development skills.",
  "Promote entrepreneurship and business growth among members.",
  "Provide mentorship from experienced professionals and business leaders.",
  "Enhance employability and leadership capabilities.",
  "Encourage financial literacy and responsible wealth management.",
  "Create networking opportunities among members and external professionals.",
  "Support youths, graduates, professionals, and business owners to reach their God-given potential.",
  "Foster economic self-reliance and community transformation.",
];
