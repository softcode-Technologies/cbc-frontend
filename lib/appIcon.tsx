import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Shared renderer for the PWA/app icons. Produces a real PNG (via next/og) of
// the brand mark: a royal-blue rounded square with the lime brand initial.
// The background fills the whole canvas, so the same image is safe to declare
// as a `maskable` icon (its important content sits well inside the safe zone).
export function renderAppIcon(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#003399",
          color: "#e6ff2a",
          fontFamily: "Georgia, serif",
          fontWeight: 700,
          fontSize: size * 0.56,
        }}
      >
        {site.shortName.charAt(0)}
      </div>
    ),
    { width: size, height: size }
  );
}
