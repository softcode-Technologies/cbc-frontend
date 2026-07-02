"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { login, authConfigured } from "@/lib/auth";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/dashboard";
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = new FormData(e.currentTarget);
    try {
      await login({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      router.push(redirectTo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <PageHero eyebrow="Member area" title="Sign in" />
      <section className="py-16">
        <Container className="max-w-md">
          {!authConfigured && (
            <p className="mb-4 rounded-lg border border-navy-100 bg-navy-50 p-3 text-sm text-navy-700">
              Member accounts require the backend API. Set NEXT_PUBLIC_API_URL.
            </p>
          )}
          <form onSubmit={onSubmit} className="grid gap-4">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Email</span>
              <input
                type="email"
                name="email"
                required
                className="w-full rounded-md border border-navy-100 px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-navy-800">Password</span>
              <input
                type="password"
                name="password"
                required
                className="w-full rounded-md border border-navy-100 px-3 py-2"
              />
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
              {pending ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p className="mt-4 text-sm text-navy-600">
            New here?{" "}
            <Link href="/register" className="font-semibold text-gold-600 hover:underline">
              Create an account
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
