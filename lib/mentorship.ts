// Mentorship — member-only (Bearer token). Members request a mentor; admins
// match/accept in the Filament panel.

import { getToken } from "./auth";

const base = () => process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

export type MentorshipRequest = {
  id: number;
  status: "pending" | "accepted" | "declined";
  message: string | null;
  mentor: { slug: string | null; name: string | null; role: string | null };
  created_at: string;
};

export async function requestMentor(input: {
  mentor_slug: string;
  message?: string;
}): Promise<void> {
  const token = getToken();
  const res = await fetch(`${base()}/api/mentorship-requests`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(input),
  });

  if (res.status === 401) throw new Error("unauthorized");
  if (res.status === 409) throw new Error("You already have a request with this mentor.");
  if (!res.ok) throw new Error("Could not send your request. Please try again.");
}

export async function myMentorshipRequests(): Promise<MentorshipRequest[]> {
  const token = getToken();
  const res = await fetch(`${base()}/api/me/mentorship-requests`, {
    headers: {
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error("unauthorized");
  const json = await res.json();
  return (json.data ?? []) as MentorshipRequest[];
}
