"use client";

import { useState, type FormEvent } from "react";
import { apiConfigured, apiPost } from "@/lib/api";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  defaultValue?: string;
};

// A self-contained form that POSTs to the Laravel API (e.g. "/api/registrations",
// "/api/newsletter", "/api/contact", "/api/leads"). Laravel validates, stores,
// and emails. When the API isn't configured yet it simulates success so the UI
// is demonstrable before the backend is live.
export function SimpleForm({
  fields,
  endpoint,
  submitLabel = "Submit",
  successMessage = "Thank you — we'll be in touch shortly.",
}: {
  fields: Field[];
  endpoint?: string;
  submitLabel?: string;
  successMessage?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());

    // No backend wired yet → simulate success for the demo.
    if (!apiConfigured || !endpoint) {
      setSubmitted(true);
      return;
    }

    setPending(true);
    try {
      await apiPost(endpoint, payload);
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-gold-400 bg-gold-50 p-5 text-navy-800">
        <p className="font-semibold">✓ {successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {fields.map((f) => (
        <label key={f.name} className="block text-sm">
          <span className="mb-1 block font-medium text-navy-800">
            {f.label}
            {f.required && <span className="text-gold-600"> *</span>}
          </span>
          {f.type === "textarea" ? (
            <textarea
              name={f.name}
              required={f.required}
              rows={4}
              className="w-full rounded-md border border-navy-100 bg-white px-3 py-2 text-navy-900 focus:border-gold-400"
            />
          ) : f.type === "select" ? (
            <select
              name={f.name}
              required={f.required}
              defaultValue={f.defaultValue ?? ""}
              className="w-full rounded-md border border-navy-100 bg-white px-3 py-2 text-navy-900 focus:border-gold-400"
            >
              <option value="" disabled>
                Select…
              </option>
              {f.options?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={f.type ?? "text"}
              name={f.name}
              required={f.required}
              defaultValue={f.defaultValue}
              className="w-full rounded-md border border-navy-100 bg-white px-3 py-2 text-navy-900 focus:border-gold-400"
            />
          )}
        </label>
      ))}
      {error && (
        <p className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 inline-flex w-fit items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending…" : submitLabel}
      </button>
      <p className="text-xs text-navy-500">
        By submitting you agree to our{" "}
        <a href="/privacy" className="underline">privacy policy</a>.
      </p>
    </form>
  );
}
