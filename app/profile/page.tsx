"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { getToken } from "@/lib/auth";
import { getProfile, updateProfile, type Profile } from "@/lib/directory";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [status, setStatus] = useState<"loading" | "ready">("loading");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login?redirect=/profile");
      return;
    }
    getProfile()
      .then((p) => {
        setProfile(p);
        setStatus("ready");
      })
      .catch(() => router.replace("/login?redirect=/profile"));
  }, [router]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);
    const f = new FormData(e.currentTarget);
    const interests = String(f.get("interests") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      await updateProfile({
        name: String(f.get("name")),
        headline: String(f.get("headline")),
        bio: String(f.get("bio")),
        location: String(f.get("location")),
        linkedin: String(f.get("linkedin")) || null,
        interests,
        is_listed: f.get("is_listed") === "on",
      });
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save.");
    } finally {
      setPending(false);
    }
  }

  if (status === "loading" || !profile) {
    return <Container className="py-28 text-center text-navy-600">Loading…</Container>;
  }

  const field = "w-full rounded-md border border-navy-100 px-3 py-2 text-sm";

  return (
    <>
      <PageHero
        eyebrow="Member area"
        title="Your profile"
        intro="Complete your profile and opt in to appear in the member networking directory."
      />
      <section className="py-16">
        <Container className="max-w-xl">
          <form onSubmit={onSubmit} className="grid gap-4">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Name</span>
              <input name="name" defaultValue={profile.name} required className={field} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Headline</span>
              <input
                name="headline"
                defaultValue={profile.headline ?? ""}
                placeholder="e.g. Entrepreneur & Career Coach"
                className={field}
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">About you</span>
              <textarea name="bio" defaultValue={profile.bio ?? ""} rows={4} className={field} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">
                Interests (comma-separated)
              </span>
              <input
                name="interests"
                defaultValue={profile.interests.join(", ")}
                placeholder="Business, Finance, Leadership"
                className={field}
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-navy-800">Location</span>
                <input name="location" defaultValue={profile.location ?? ""} className={field} />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-navy-800">LinkedIn URL</span>
                <input
                  name="linkedin"
                  type="url"
                  defaultValue={profile.linkedin ?? ""}
                  placeholder="https://linkedin.com/in/…"
                  className={field}
                />
              </label>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="is_listed"
                defaultChecked={profile.is_listed}
                className="h-4 w-4"
              />
              <span className="text-navy-800">
                List me in the member networking directory
              </span>
            </label>

            {error && <p className="text-sm font-medium text-red-600">{error}</p>}
            {saved && (
              <p className="text-sm font-semibold text-gold-600">✓ Profile saved.</p>
            )}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={pending}
                className="rounded-md bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white disabled:opacity-60"
              >
                {pending ? "Saving…" : "Save profile"}
              </button>
              <Link href="/directory" className="text-sm font-semibold text-gold-600 hover:underline">
                View directory →
              </Link>
            </div>
          </form>
        </Container>
      </section>
    </>
  );
}
