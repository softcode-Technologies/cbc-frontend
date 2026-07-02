# KWLA Platform — Phase 1 Website

Digital platform for **Kingdom Wealth and Leadership Academy** and its *Church
Business and Career Empowerment Seminar*. This is **Phase 1** (the marketing
website) from [`plan.md`](./plan.md), built on the **Option B** stack so Phase 2
(member app: accounts, learning portal, mentorship, payments) grows on the same
foundation.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for a mobile-first, responsive UI
- SEO built in: per-page metadata, Open Graph, `sitemap.xml`, `robots.txt`
- Accessibility: skip-link, focus rings, semantic markup (WCAG 2.1 AA target)
- i18n-ready architecture; timezone-aware event times

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

```
app/                  Routes (App Router)
  page.tsx            Home
  about/              About + leadership
  programmes/         Index + /[track] for each of the 5 tracks
  events/             Events list + /register form
  mentors/            Mentor & speaker profiles
  resources/          Blog / resources
  get-involved/       Mentor/partner/donate + newsletter
  contact/            Contact form + details
  privacy/            Privacy policy (GDPR template)
  sitemap.ts robots.ts
components/           Header, Footer, Container, Button, forms, etc.
lib/                  site config + content data (site, programmes, events, mentors)
```

## Content is data-driven

Programme tracks, events, and mentors live in `lib/*.ts`. Editing those updates
the whole site. **Next step toward launch:** move this content into a headless
CMS (Sanity / Strapi / Payload) so non-technical staff publish without a
developer (plan.md §4 cross-cutting CMS).

## Before launch (see plan.md §11)

- [ ] Replace placeholder bios, mentors, and images with authentic content
- [ ] Secure the real domain + branded email; set `site.url`/`site.email` in `lib/site.ts`
- [ ] Wire forms to a real handler (`SimpleForm` has a `TODO` marker) — API route + email
- [ ] Add a cookie-consent banner and have the privacy policy reviewed
- [ ] Add analytics (e.g. Plausible / GA4)
- [ ] Add Open Graph image + favicon

## Phase 2+ (later)

Auth (Clerk/Supabase), member dashboard, learning portal, mentorship matching,
multi-currency payments (Stripe + Paystack/Flutterwave). The `lib/` data shapes
are intentionally forward-compatible with these features.
