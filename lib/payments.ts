// Payments (Paystack). Initialize returns a hosted checkout URL to redirect to;
// after paying, Paystack returns the visitor to /payments/callback?reference=…
// which we verify. Public — guests can donate.

import { getToken } from "./auth";

const base = () => process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

export const paymentsConfigured = (process.env.NEXT_PUBLIC_API_URL ?? "").length > 0;

export async function initializePayment(input: {
  email: string;
  amount: number;
  purpose?: "donation" | "event" | "course";
}): Promise<{ authorization_url: string; reference: string }> {
  const token = getToken();
  const res = await fetch(`${base()}/api/payments/initialize`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(input),
  });

  if (res.status === 503) {
    throw new Error("Online payments aren't set up yet. Please check back soon.");
  }
  if (!res.ok) throw new Error("Could not start the payment. Please try again.");
  return res.json();
}

export async function verifyPayment(reference: string): Promise<"success" | "failed" | "pending"> {
  const res = await fetch(`${base()}/api/payments/verify/${encodeURIComponent(reference)}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) return "failed";
  const json = await res.json();
  return json.status ?? "failed";
}
