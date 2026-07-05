// Partners / sponsors. Source of truth is the Laravel API (GET /api/partners,
// approved + published only); the array below is the fallback when the API is
// unset so the page still builds and renders standalone.

import { apiGet, apiConfigured, unwrap } from "./api";

export type PartnerTier = "bronze" | "silver" | "gold" | "partner";

export type Partner = {
  organisation: string;
  website: string | null;
  logo_url: string | null;
  tier: PartnerTier;
  blurb: string | null;
};

export const partners: Partner[] = [
  {
    organisation: "Partner Organisation",
    website: "https://example.com",
    logo_url: null,
    tier: "gold",
    blurb:
      "A short line on how this partner supports the mission. Replace before launch.",
  },
  {
    organisation: "Sponsor Name",
    website: null,
    logo_url: null,
    tier: "silver",
    blurb: "Add an authentic description of this sponsor and their contribution.",
  },
];

// Display order + labels for tiers (highest first).
export const tierMeta: Record<PartnerTier, { label: string; rank: number }> = {
  gold: { label: "Gold", rank: 0 },
  silver: { label: "Silver", rank: 1 },
  bronze: { label: "Bronze", rank: 2 },
  partner: { label: "Partner", rank: 3 },
};

export async function getPartners(): Promise<Partner[]> {
  if (!apiConfigured) return partners;
  try {
    return unwrap(await apiGet<Partner[] | { data: Partner[] }>("/api/partners"));
  } catch {
    return partners;
  }
}
