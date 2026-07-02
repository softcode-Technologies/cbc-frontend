"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/auth";
import { requestMentor } from "@/lib/mentorship";

// Member action shown on each mentor card. Guests are sent to login; members
// get an inline message box that POSTs a mentorship request.
export function RequestMentorButton({ mentorSlug }: { mentorSlug: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function start() {
    if (!getToken()) {
      router.push("/login?redirect=/mentors");
      return;
    }
    setOpen(true);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const message = String(new FormData(e.currentTarget).get("message") || "");
    try {
      await requestMentor({ mentor_slug: mentorSlug, message });
      setDone(true);
      setOpen(false);
    } catch (err) {
      if (err instanceof Error && err.message === "unauthorized") {
        router.push("/login?redirect=/mentors");
        return;
      }
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <p className="mt-4 text-sm font-semibold text-gold-600">
        ✓ Request sent — we&apos;ll be in touch.
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={start}
        className="mt-4 rounded-md border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50"
      >
        Request mentorship
      </button>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 grid gap-2">
      <textarea
        name="message"
        rows={3}
        placeholder="Briefly, what would you like help with?"
        className="w-full rounded-md border border-navy-100 px-3 py-2 text-sm"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send request"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-md border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-700"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
