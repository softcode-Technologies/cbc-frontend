import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// PWA web app manifest (Phase 3). Next.js serves this at /manifest.webmanifest
// and auto-injects <link rel="manifest">. Icons are generated as real PNGs by
// the route handlers in app/icon-192.png and app/icon-512.png (via next/og),
// so no binary assets need to be committed.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.mission,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#003399",
    categories: ["education", "business", "productivity"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        // Full-bleed brand background makes this safe to use as maskable.
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
