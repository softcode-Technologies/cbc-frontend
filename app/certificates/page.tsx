"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { LocalDate } from "@/components/LocalDate";
import { getToken } from "@/lib/auth";
import { getMyCertificates, type Certificate } from "@/lib/certificates";

export default function CertificatesPage() {
  const router = useRouter();
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [status, setStatus] = useState<"loading" | "ready">("loading");

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login?redirect=/certificates");
      return;
    }
    getMyCertificates()
      .then((c) => {
        setCerts(c);
        setStatus("ready");
      })
      .catch(() => router.replace("/login?redirect=/certificates"));
  }, [router]);

  if (status === "loading") {
    return <Container className="py-28 text-center text-navy-600">Loading…</Container>;
  }

  return (
    <>
      <PageHero eyebrow="Member area" title="Your certificates" />
      <section className="py-16">
        <Container className="max-w-2xl">
          {certs.length === 0 ? (
            <p className="text-navy-600">
              You haven&apos;t earned any certificates yet.{" "}
              <Link href="/learn" className="font-semibold text-gold-600 hover:underline">
                Start a course →
              </Link>
            </p>
          ) : (
            <ul className="grid gap-4">
              {certs.map((c) => (
                <li
                  key={c.certificate_number}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-navy-100 bg-white p-5"
                >
                  <div>
                    <p className="font-bold text-navy-900">{c.course}</p>
                    <p className="text-xs text-navy-500">
                      {c.certificate_number} · Issued <LocalDate iso={c.issued_at} />
                    </p>
                  </div>
                  <Link
                    href={`/certificates/${c.certificate_number}`}
                    className="rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white"
                  >
                    View
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
