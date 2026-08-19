// API client for the Laravel backend (hosted on the VPS at api.kwla.org).
//
// Decoupled architecture: this Next.js app (Vercel) fetches data and submits
// forms to the Laravel REST API. Set NEXT_PUBLIC_API_URL in the environment.
// When it's unset (e.g. before the backend exists), read helpers fall back to
// the local sample data in lib/*, so the site still builds and renders.

export const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

export const apiConfigured = API_URL.length > 0;

type FetchOpts = {
  // ISR: re-fetch from Laravel at most this often (seconds). This is only the
  // safety net — the admin panel pushes changes through immediately via the
  // on-demand purge in app/api/revalidate (see cacheTag below).
  revalidate?: number;
  // Extra cache tags to attach beyond the ones derived from `path`.
  tags?: string[];
  signal?: AbortSignal;
};

// Cache tag for an API path: "/api/events" and "/api/posts/my-slug" become
// "events" and "posts". Laravel purges by this name whenever a record of that
// type is created, updated, or deleted, so admin edits appear right away.
export function cacheTag(path: string): string {
  return path.replace(/^\/+/, "").replace(/^api\//, "").split("/")[0] || "api";
}

export async function apiGet<T>(path: string, opts: FetchOpts = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
    next: {
      revalidate: opts.revalidate ?? 300,
      tags: ["api", cacheTag(path), ...(opts.tags ?? [])],
    },
    signal: opts.signal,
  });
  if (!res.ok) {
    throw new Error(`API GET ${path} failed: ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function apiPost<T>(
  path: string,
  body: unknown
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`API POST ${path} failed: ${res.status} ${detail}`);
  }
  return (await res.json()) as T;
}

// Laravel commonly wraps collections in a `data` key (API Resources).
export function unwrap<T>(payload: T | { data: T }): T {
  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}
