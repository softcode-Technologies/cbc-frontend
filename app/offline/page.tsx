import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";

// Offline fallback shown by the service worker when a navigation fails with no
// network. Kept fully static so it can be precached.
export const metadata: Metadata = {
  title: "Offline",
  description: "You appear to be offline.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <Container className="py-28 text-center">
      <p className="font-serif text-6xl font-bold text-gold-500">Offline</p>
      <h1 className="mt-4 text-2xl font-bold">You&apos;re offline</h1>
      <p className="mt-2 text-navy-700">
        We couldn&apos;t reach the network. Check your connection and try again —
        pages you&apos;ve already visited may still work offline.
      </p>
      <Button href="/" className="mt-6">
        Back to home
      </Button>
    </Container>
  );
}
