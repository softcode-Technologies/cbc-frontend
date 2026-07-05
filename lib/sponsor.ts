// Sponsor portal — a linked sponsor account manages its own public listing
// (member-only, Bearer token). Mirrors lib/directory.ts.

import { getToken } from "./auth";

const base = () => process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

function authHeaders(extra: Record<string, string> = {}) {
  const token = getToken();
  return {
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

// tier/status/is_published are read-only here (set by admin on approval).
export type SponsorListing = {
  organisation: string;
  contact_name: string | null;
  email: string | null;
  website: string | null;
  logo_url: string | null;
  blurb: string | null;
  tier: string;
  status: string;
  is_published: boolean;
};

export type SponsorEditable = {
  organisation: string;
  contact_name: string | null;
  website: string | null;
  logo_url: string | null;
  blurb: string | null;
};

// Returns null when the signed-in account has no linked partner listing yet.
export async function getMyPartner(): Promise<SponsorListing | null> {
  const res = await fetch(`${base()}/api/me/partner`, { headers: authHeaders() });
  if (!res.ok) throw new Error("unauthorized");
  return (await res.json()).partner;
}

export async function updateMyPartner(input: SponsorEditable): Promise<void> {
  const res = await fetch(`${base()}/api/me/partner`, {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(input),
  });
  if (res.status === 404) throw new Error("No sponsor listing is linked to your account yet.");
  if (res.status === 422) throw new Error("Please check your entries (website and logo must be full URLs).");
  if (!res.ok) throw new Error("Could not save your listing.");
}
