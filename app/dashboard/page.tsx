"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import {
  getToken,
  me,
  myRegistrations,
  logout,
  type AuthUser,
  type MyRegistration,
} from "@/lib/auth";
import {
  myMentorshipRequests,
  type MentorshipRequest,
} from "@/lib/mentorship";
import { getProgress, type ProgressSummary } from "@/lib/courses";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [registrations, setRegistrations] = useState<MyRegistration[]>([]);
  const [mentorships, setMentorships] = useState<MentorshipRequest[]>([]);
  const [progress, setProgress] = useState<ProgressSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    (async () => {
      try {
        const [u, regs, mreqs, prog] = await Promise.all([
          me(),
          myRegistrations(),
          myMentorshipRequests().catch(() => []),
          getProgress().catch(() => []),
        ]);
        setUser(u);
        setRegistrations(regs);
        setMentorships(mreqs);
        setProgress(prog);
      } catch {
        router.replace("/login"); // token invalid/expired
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  async function onLogout() {
    await logout();
    router.replace("/login");
  }

  if (loading) {
    return (
      <Container className="py-28 text-center text-navy-600">Loading…</Container>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Member dashboard"
        title={user ? `Welcome, ${user.name}` : "Dashboard"}
      />
      <section className="py-16">
        <Container>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Your event registrations</h2>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-md border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50"
            >
              Sign out
            </button>
          </div>

          {registrations.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-navy-100 bg-navy-50 p-8 text-center">
              <p className="text-navy-700">
                You haven&apos;t registered for any events yet.
              </p>
              <Button href="/events" className="mt-4">
                Browse events
              </Button>
            </div>
          ) : (
            <ul className="mt-6 divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white">
              {registrations.map((r) => (
                <li key={r.id} className="flex items-center justify-between p-4">
                  <span className="font-medium text-navy-900">
                    {r.event ?? "Seminar"}
                  </span>
                  <Link href="/events" className="text-sm text-gold-600 hover:underline">
                    View events →
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <h2 className="mt-12 text-xl font-bold">Your mentorship requests</h2>
          {mentorships.length === 0 ? (
            <p className="mt-4 text-sm text-navy-600">
              You haven&apos;t requested a mentor yet.{" "}
              <Link href="/mentors" className="font-semibold text-gold-600 hover:underline">
                Find a mentor →
              </Link>
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white">
              {mentorships.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-4 p-4">
                  <span className="font-medium text-navy-900">
                    {m.mentor.name ?? "Mentor"}
                    {m.mentor.role && (
                      <span className="block text-xs font-normal text-navy-600">
                        {m.mentor.role}
                      </span>
                    )}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      m.status === "accepted"
                        ? "bg-gold-50 text-gold-600"
                        : m.status === "declined"
                          ? "bg-navy-50 text-navy-500"
                          : "bg-navy-50 text-navy-700"
                    }`}
                  >
                    {m.status}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {progress.length > 0 && (
            <>
              <h2 className="mt-12 text-xl font-bold">Your learning progress</h2>
              <ul className="mt-4 grid gap-4">
                {progress.map((p) => (
                  <li
                    key={p.slug}
                    className="rounded-2xl border border-navy-100 bg-white p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <Link
                        href={`/learn/${p.slug}`}
                        className="font-medium text-navy-900 hover:text-gold-600"
                      >
                        {p.title}
                        {p.category && (
                          <span className="block text-xs font-normal text-navy-500">
                            {p.category}
                          </span>
                        )}
                      </Link>
                      <span className="whitespace-nowrap text-sm font-semibold text-navy-700">
                        {p.percent}%
                      </span>
                    </div>
                    <div
                      className="mt-2 h-2 overflow-hidden rounded-full bg-navy-100"
                      role="progressbar"
                      aria-valuenow={p.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${p.title} progress`}
                    >
                      <div
                        className="h-full rounded-full bg-gold-500"
                        style={{ width: `${p.percent}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-navy-500">
                      {p.completed} of {p.total} lessons complete
                    </p>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy-100 bg-white p-6">
              <h3 className="text-lg font-bold">Continue learning</h3>
              <p className="mt-1 text-sm text-navy-700">
                Explore courses across all five tracks in the learning portal.
              </p>
              <div className="mt-4 flex gap-3">
                <Button href="/learn">Learning portal</Button>
                <Link
                  href="/certificates"
                  className="inline-flex items-center rounded-md border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50"
                >
                  My certificates
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white p-6">
              <h3 className="text-lg font-bold">Community</h3>
              <p className="mt-1 text-sm text-navy-700">
                Network with fellow members, or update your profile to be listed.
              </p>
              <div className="mt-4 flex gap-3">
                <Button href="/directory">Member directory</Button>
                <Link
                  href="/profile"
                  className="inline-flex items-center rounded-md border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50"
                >
                  Edit profile
                </Link>
              </div>
            </div>
            {user?.role === "sponsor" && (
              <div className="rounded-2xl border border-navy-100 bg-white p-6">
                <h3 className="text-lg font-bold">Sponsorship</h3>
                <p className="mt-1 text-sm text-navy-700">
                  Manage your organisation&apos;s public listing on the partners
                  page.
                </p>
                <div className="mt-4 flex gap-3">
                  <Button href="/sponsor">Sponsor dashboard</Button>
                  <Link
                    href="/partners"
                    className="inline-flex items-center rounded-md border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50"
                  >
                    Partners page
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
