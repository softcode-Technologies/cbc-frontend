"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { verifyPayment } from "@/lib/payments";

function Callback() {
  const params = useSearchParams();
  // Paystack appends both `reference` and `trxref`.
  const reference = params.get("reference") || params.get("trxref");
  const [status, setStatus] = useState<"checking" | "success" | "failed">("checking");

  useEffect(() => {
    if (!reference) {
      setStatus("failed");
      return;
    }
    verifyPayment(reference)
      .then((s) => setStatus(s === "success" ? "success" : "failed"))
      .catch(() => setStatus("failed"));
  }, [reference]);

  return (
    <Container className="max-w-md py-16 text-center">
      {status === "checking" && <p className="text-navy-600">Confirming your payment…</p>}
      {status === "success" && (
        <div>
          <p className="font-serif text-5xl text-gold-500">✓</p>
          <h2 className="mt-4 text-2xl font-bold">Thank you!</h2>
          <p className="mt-2 text-navy-700">
            Your payment was successful. A receipt has been sent to your email.
          </p>
          <Link href="/" className="mt-6 inline-block font-semibold text-gold-600">
            Back to home
          </Link>
        </div>
      )}
      {status === "failed" && (
        <div>
          <h2 className="text-2xl font-bold">We couldn&apos;t confirm your payment</h2>
          <p className="mt-2 text-navy-700">
            If you were charged, please contact us and we&apos;ll sort it out.
          </p>
          <Link href="/give" className="mt-6 inline-block font-semibold text-gold-600">
            Try again
          </Link>
        </div>
      )}
    </Container>
  );
}

export default function PaymentCallbackPage() {
  return (
    <>
      <PageHero eyebrow="Payment" title="Payment status" />
      <section className="py-8">
        <Suspense fallback={<Container className="py-16 text-center">Loading…</Container>}>
          <Callback />
        </Suspense>
      </section>
    </>
  );
}
