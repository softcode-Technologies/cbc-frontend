"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { site } from "@/lib/site";
import { verifyCertificate, type CertificateVerification } from "@/lib/certificates";

// Public, printable certificate view — also serves as the shareable
// verification page (anyone with the number can confirm it's genuine).
export default function CertificateView({
  params,
}: {
  params: { number: string };
}) {
  const [cert, setCert] = useState<CertificateVerification | null>(null);

  useEffect(() => {
    verifyCertificate(params.number).then(setCert);
  }, [params.number]);

  if (!cert) {
    return <Container className="py-28 text-center text-navy-600">Verifying…</Container>;
  }

  if (!cert.valid) {
    return (
      <Container className="py-28 text-center">
        <h1 className="text-2xl font-bold">Certificate not found</h1>
        <p className="mt-2 text-navy-700">
          We couldn&apos;t verify a certificate with that number.
        </p>
        <Link href="/" className="mt-6 inline-block font-semibold text-gold-600">
          Back to home
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl rounded-2xl border-4 border-gold-500 bg-white p-10 text-center shadow-sm sm:p-16">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
          {site.name}
        </p>
        <p className="mt-8 text-sm uppercase tracking-widest text-navy-500">
          Certificate of Completion
        </p>
        <p className="mt-6 text-navy-700">This is to certify that</p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
          {cert.name}
        </h1>
        <p className="mt-6 text-navy-700">has successfully completed</p>
        <p className="mt-2 text-xl font-bold text-navy-900">{cert.course}</p>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-navy-100 pt-6 text-xs text-navy-500 sm:flex-row">
          <span>Certificate No: {cert.certificate_number}</span>
          <span>
            Issued:{" "}
            {cert.issued_at
              ? new Date(cert.issued_at).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : ""}
          </span>
        </div>
        <p className="mt-6 text-xs italic text-navy-500">&ldquo;{site.motto}&rdquo;</p>
      </div>

      <div className="mx-auto mt-6 flex max-w-3xl justify-center gap-4 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-md bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-700"
        >
          Print / Save as PDF
        </button>
        <Link
          href="/certificates"
          className="rounded-md border border-navy-100 px-5 py-2.5 text-sm font-semibold text-navy-700 hover:bg-navy-50"
        >
          My certificates
        </Link>
      </div>
    </Container>
  );
}
