"use client";

import { useState, type FormEvent } from "react";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { initializePayment } from "@/lib/payments";
import { site } from "@/lib/site";

const PRESETS = [2000, 5000, 10000, 25000];

export default function GivePage() {
  const [amount, setAmount] = useState(5000);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = new FormData(e.currentTarget);
    try {
      const { authorization_url } = await initializePayment({
        email: String(form.get("email")),
        amount: Number(form.get("amount")),
        purpose: "donation",
      });
      window.location.href = authorization_url; // hand off to Paystack checkout
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setPending(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Give"
        title="Support the mission"
        intro="Your gift helps raise spiritually grounded, economically empowered believers. Secure payment via Paystack."
      />
      <section className="py-16">
        <Container className="max-w-md">
          <form onSubmit={onSubmit} className="grid gap-4">
            <div>
              <span className="mb-2 block text-sm font-medium text-navy-800">
                Amount (NGN)
              </span>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setAmount(v)}
                    className={`rounded-md border px-4 py-2 text-sm font-semibold ${
                      amount === v
                        ? "border-gold-400 bg-gold-50 text-navy-900"
                        : "border-navy-100 text-navy-700 hover:bg-navy-50"
                    }`}
                  >
                    ₦{v.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">
                Custom amount (NGN)
              </span>
              <input
                type="number"
                name="amount"
                min={100}
                required
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full rounded-md border border-navy-100 px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Email</span>
              <input
                type="email"
                name="email"
                required
                className="w-full rounded-md border border-navy-100 px-3 py-2"
              />
            </label>
            {error && (
              <p className="text-sm font-medium text-red-600" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white disabled:opacity-60"
            >
              {pending ? "Redirecting…" : `Give ₦${amount.toLocaleString()}`}
            </button>
            <p className="text-xs text-navy-500">
              You&apos;ll be redirected to Paystack to complete your gift securely.
              {" "}
              {site.name} never sees your card details.
            </p>
          </form>
        </Container>
      </section>
    </>
  );
}
