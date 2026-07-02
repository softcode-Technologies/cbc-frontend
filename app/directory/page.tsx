"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { getToken } from "@/lib/auth";
import { getDirectory, type DirectoryMember } from "@/lib/directory";

export default function DirectoryPage() {
  const router = useRouter();
  const [members, setMembers] = useState<DirectoryMember[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login?redirect=/directory");
      return;
    }
    getDirectory()
      .then((m) => {
        setMembers(m);
        setStatus("ready");
      })
      .catch(() => router.replace("/login?redirect=/directory"));
  }, [router]);

  if (status === "loading") {
    return <Container className="py-28 text-center text-navy-600">Loading directory…</Container>;
  }

  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Member directory"
        intro="Connect and network with fellow members. Want to appear here? Opt in from your profile."
      />
      <section className="py-16">
        <Container>
          <div className="mb-6 flex justify-end">
            <Link href="/profile" className="text-sm font-semibold text-gold-600 hover:underline">
              Edit my profile →
            </Link>
          </div>
          {members.length === 0 ? (
            <p className="text-navy-600">
              No members are listed yet. Be the first —{" "}
              <Link href="/profile" className="font-semibold text-gold-600 hover:underline">
                opt in from your profile
              </Link>
              .
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((m, i) => (
                <article key={i} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-navy-800 font-serif text-lg font-bold text-gold-500">
                    {m.name.charAt(0)}
                  </div>
                  <h2 className="mt-3 text-lg font-bold">{m.name}</h2>
                  {m.headline && <p className="text-sm text-gold-600">{m.headline}</p>}
                  {m.location && <p className="mt-1 text-xs text-navy-500">{m.location}</p>}
                  {m.bio && <p className="mt-3 line-clamp-3 text-sm text-navy-700">{m.bio}</p>}
                  {m.interests.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {m.interests.map((x) => (
                        <li key={x} className="rounded-full bg-navy-50 px-3 py-1 text-xs text-navy-700">
                          {x}
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.linkedin && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-sm font-semibold text-gold-600 hover:underline"
                    >
                      Connect on LinkedIn →
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
