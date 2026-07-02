import type { MetadataRoute } from "next";
import { site, nav } from "@/lib/site";
import { tracks } from "@/lib/programmes";
import { getPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, "");
  const staticPaths = [...nav.map((n) => n.href), "/privacy", "/events/register"];

  const pages = staticPaths.map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));

  const trackPages = tracks.map((t) => ({
    url: `${base}/programmes/${t.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const posts = await getPosts();
  const postPages = posts.map((p) => ({
    url: `${base}/resources/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...pages, ...trackPages, ...postPages];
}
