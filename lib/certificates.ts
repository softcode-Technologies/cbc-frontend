// Course-completion certificates. Completion + listing are member-only; the
// verification endpoint is public so a certificate can be shared and checked.

import { getToken } from "./auth";

const base = () => process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

function authHeaders() {
  const token = getToken();
  return {
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export type Certificate = {
  certificate_number: string;
  course: string | null;
  category?: string | null;
  issued_at: string;
};

export type CertificateVerification = {
  valid: boolean;
  certificate_number?: string;
  name?: string;
  course?: string;
  issued_at?: string;
};

export async function completeCourse(slug: string): Promise<string> {
  const res = await fetch(`${base()}/api/courses/${slug}/complete`, {
    method: "POST",
    headers: authHeaders(),
  });
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error("Could not issue your certificate.");
  return (await res.json()).certificate_number as string;
}

export async function getMyCertificates(): Promise<Certificate[]> {
  const res = await fetch(`${base()}/api/me/certificates`, { headers: authHeaders() });
  if (!res.ok) throw new Error("unauthorized");
  return (await res.json()).data ?? [];
}

export async function verifyCertificate(number: string): Promise<CertificateVerification> {
  const res = await fetch(`${base()}/api/certificates/${encodeURIComponent(number)}`, {
    headers: { Accept: "application/json" },
  });
  if (res.status === 404) return { valid: false };
  if (!res.ok) return { valid: false };
  return res.json();
}
