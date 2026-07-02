import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Dynamic social share image (Open Graph + Twitter) in the brand colours.
export const runtime = "edge";
export const alt = `${site.name} — ${site.motto}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "linear-gradient(135deg, #001f5e 0%, #003399 100%)",
          color: "white",
          padding: "80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 30,
            color: "#e6ff2a",
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#002774",
              color: "#e6ff2a",
              fontSize: 40,
            }}
          >
            {site.shortName.charAt(0)}
          </div>
          {site.shortName}
        </div>
        <div style={{ marginTop: 32, fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          {site.name}
        </div>
        <div style={{ marginTop: 24, fontSize: 34, color: "#d3e0f7", maxWidth: 900 }}>
          {site.motto}
        </div>
      </div>
    ),
    { ...size }
  );
}
