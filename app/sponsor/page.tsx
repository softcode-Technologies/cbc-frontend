"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { getToken } from "@/lib/auth";
import { getMyPartner, updateMyPartner, type SponsorListing } from "@/lib/sponsor";

const statusStyles: Record<string, string> = {
  approved: "bg-gold-50 text-gold-600",
  pending: "bg-navy-50 text-navy-700",
  declined: "bg-navy-50 text-navy-500",
};

export default function SponsorPage() {
  const router = useRouter();
  const [listing, setListing] = useState<SponsorListing | null>(null);
  const [status, setStatus] = useState<"loading" | "ready">("loading");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login?redirect=/sponsor");
      return;
    }
    getMyPartner()
      .then((p) => {
        setListing(p);
        setStatus("ready");
      })
      .catch(() => router.replace("/login?redirect=/sponsor"));
  }, [router]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);
    const f = new FormData(e.currentTarget);
    try {
      await updateMyPartner({
        organisation: String(f.get("organisation")),
        contact_name: String(f.get("contact_name")) || null,
        website: String(f.get("website")) || null,
        logo_url: String(f.get("logo_url")) || null,
        blurb: String(f.get("blurb")) || null,
      });
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save.");
    } finally {
      setPending(false);
    }
  }

  if (status === "loading") {
    return <Container className="py-28 text-center text-navy-600">Loading…</Container>;
  }

  // Signed-in account with no linked partner listing yet.
  if (!listing) {
    return (
      <>
        <PageHero eyebrow="Sponsor area" title="Sponsor dashboard" />
        <section className="py-16">
          <Container className="max-w-xl">
            <div className="rounded-2xl border border-navy-100 bg-navy-50 p-8 text-center">
              <p className="text-navy-700">
                Your account isn&apos;t linked to a sponsor listing yet.
              </p>
              <p className="mt-2 text-sm text-navy-600">
                If your organisation has applied to partner, our team will link
                your account once your application is approved.
              </p>
              <Link
                href="/partners#apply"
                className="mt-4 inline-block text-sm font-semibold text-gold-600 hover:underline"
              >
                Apply to become a partner →
              </Link>
            </div>
          </Container>
        </section>
      </>
    );
  }

  const field = "w-full rounded-md border border-navy-100 px-3 py-2 text-sm";

  return (
    <>
      <PageHero
        eyebrow="Sponsor area"
        title="Your sponsor listing"
        intro="Keep your organisation's details current. These appear on our public partners page once published."
      />
      <section className="py-16">
        <Container className="max-w-xl">
          <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-navy-100 bg-white p-4 text-sm">
            <span className="font-medium text-navy-800">Status:</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                statusStyles[listing.status] ?? "bg-navy-50 text-navy-700"
              }`}
            >
              {listing.status}
            </span>
            <span className="font-medium text-navy-800">Tier:</span>
            <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold capitalize text-navy-700">
              {listing.tier}
            </span>
            <span className="font-medium text-navy-800">Public:</span>
            <span className="text-navy-600">
              {listing.is_published ? "Yes — live on the partners page" : "Not yet published"}
            </span>
          </div>

          <form onSubmit={onSubmit} className="grid gap-4">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Organisation</span>
              <input name="organisation" defaultValue={listing.organisation} required className={field} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Contact name</span>
              <input name="contact_name" defaultValue={listing.contact_name ?? ""} className={field} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Website</span>
              <input
                name="website"
                type="url"
                defaultValue={listing.website ?? ""}
                placeholder="https://…"
                className={field}
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Logo URL</span>
              <input
                name="logo_url"
                type="url"
                defaultValue={listing.logo_url ?? ""}
                placeholder="https://…/logo.png"
                className={field}
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">About your organisation</span>
              <textarea name="blurb" defaultValue={listing.blurb ?? ""} rows={4} className={field} />
            </label>

            {error && <p className="text-sm font-medium text-red-600">{error}</p>}
            {saved && <p className="text-sm font-semibold text-gold-600">✓ Listing saved.</p>}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={pending}
                className="rounded-md bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white disabled:opacity-60"
              >
                {pending ? "Saving…" : "Save listing"}
              </button>
              <Link href="/partners" className="text-sm font-semibold text-gold-600 hover:underline">
                View partners page →
              </Link>
            </div>
          </form>
        </Container>
      </section>
    </>
  );
}
