// Phase 2 member auth — token-based (Sanctum personal access tokens).
// Client-only: the token lives in localStorage and is sent as a Bearer header.
// For a hardened setup, move to Sanctum cookie auth on a shared parent domain.

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";
const TOKEN_KEY = "cbc-token";

export const authConfigured = API_URL.length > 0;

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

function setToken(token: string) {
  window.localStorage.setItem(TOKEN_KEY, token);
}

function clearToken() {
  window.localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      message = data.message || message;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
}

export async function register(input: {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}): Promise<AuthUser> {
  const { user, token } = await request<{ user: AuthUser; token: string }>(
    "/api/auth/register",
    { method: "POST", body: JSON.stringify(input) }
  );
  setToken(token);
  return user;
}

export async function login(input: {
  email: string;
  password: string;
}): Promise<AuthUser> {
  const { user, token } = await request<{ user: AuthUser; token: string }>(
    "/api/auth/login",
    { method: "POST", body: JSON.stringify(input) }
  );
  setToken(token);
  return user;
}

export async function me(): Promise<AuthUser> {
  const { user } = await request<{ user: AuthUser }>("/api/auth/me");
  return user;
}

export type MyRegistration = { id: number; event: string | null; created_at: string };

export async function myRegistrations(): Promise<MyRegistration[]> {
  const { data } = await request<{ data: MyRegistration[] }>("/api/me/registrations");
  return data;
}

export async function logout(): Promise<void> {
  try {
    await request("/api/auth/logout", { method: "POST" });
  } catch {
    /* even if the call fails, drop the local token */
  }
  clearToken();
}
