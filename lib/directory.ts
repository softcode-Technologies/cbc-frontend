// Member networking directory + own-profile editing (member-only, Bearer token).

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

export type DirectoryMember = {
  name: string;
  headline: string | null;
  bio: string | null;
  interests: string[];
  location: string | null;
  linkedin: string | null;
};

export type Profile = {
  name: string;
  email: string;
  headline: string | null;
  bio: string | null;
  interests: string[];
  location: string | null;
  linkedin: string | null;
  is_listed: boolean;
};

export async function getDirectory(): Promise<DirectoryMember[]> {
  const res = await fetch(`${base()}/api/directory`, { headers: authHeaders() });
  if (!res.ok) throw new Error("unauthorized");
  return (await res.json()).data ?? [];
}

export async function getProfile(): Promise<Profile> {
  const res = await fetch(`${base()}/api/me/profile`, { headers: authHeaders() });
  if (!res.ok) throw new Error("unauthorized");
  return (await res.json()).profile;
}

export async function updateProfile(input: Partial<Profile>): Promise<void> {
  const res = await fetch(`${base()}/api/me/profile`, {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(input),
  });
  if (res.status === 422) throw new Error("Please check your entries (e.g. LinkedIn must be a full URL).");
  if (!res.ok) throw new Error("Could not save your profile.");
}
