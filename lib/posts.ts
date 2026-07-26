// Blog / Resources posts. Source of truth is the Laravel API (GET /api/posts,
// GET /api/posts/{slug}); the array below is the fallback used when
// NEXT_PUBLIC_API_URL is unset, so the site builds standalone.

import { apiGet, apiConfigured, unwrap } from "./api";

export type Post = {
  slug: string;
  title: string;
  category: string | null;
  author: string | null;
  excerpt: string | null;
  body?: string;
  published_at: string | null;
};

const samplePosts: Post[] = [
  {
    slug: "sample-resource",
    title: "Resources coming soon",
    category: "General",
    author: "Career Business Masterclass",
    excerpt:
      "Articles and scripture-anchored insights will be published here. Connect the backend to manage posts from the admin.",
    body: "Articles and scripture-anchored insights will be published here.\n\nConnect the backend API to publish and manage posts from the Filament admin.",
    published_at: null,
  },
];

export async function getPosts(): Promise<Post[]> {
  if (!apiConfigured) return samplePosts;
  try {
    return unwrap(await apiGet<Post[] | { data: Post[] }>("/api/posts"));
  } catch {
    return samplePosts;
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!apiConfigured) {
    return samplePosts.find((p) => p.slug === slug) ?? null;
  }
  try {
    return unwrap(await apiGet<Post | { data: Post }>(`/api/posts/${slug}`));
  } catch {
    return null;
  }
}
