"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { register, authConfigured } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = new FormData(e.currentTarget);
    try {
      await register({
        name: String(form.get("name")),
        email: String(form.get("email")),
        password: String(form.get("password")),
        password_confirmation: String(form.get("password_confirmation")),
      });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setPending(false);
    }
  }

  const field = "w-full rounded-md border border-navy-100 px-3 py-2";

  return (
    <>
      <PageHero
        eyebrow="Member area"
        title="Create your account"
        intro="Join to track your registrations and access member resources."
      />
      <section className="py-16">
        <Container className="max-w-md">
          {!authConfigured && (
            <p className="mb-4 rounded-lg border border-navy-100 bg-navy-50 p-3 text-sm text-navy-700">
              Member accounts require the backend API. Set NEXT_PUBLIC_API_URL.
            </p>
          )}
          <form onSubmit={onSubmit} className="grid gap-4">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Full name</span>
              <input type="text" name="name" required className={field} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Email</span>
              <input type="email" name="email" required className={field} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Password</span>
              <input type="password" name="password" required minLength={8} className={field} />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Confirm password</span>
              <input type="password" name="password_confirmation" required minLength={8} className={field} />
            </label>
            {error && (
              <p className="text-sm font-medium text-red-600" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-gold-600 hover:text-white disabled:opacity-60"
            >
              {pending ? "Creating…" : "Create account"}
            </button>
          </form>
          <p className="mt-4 text-sm text-navy-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-gold-600 hover:underline">
              Sign in
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
