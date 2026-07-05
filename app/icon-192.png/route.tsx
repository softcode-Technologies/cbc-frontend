import { renderAppIcon } from "@/lib/appIcon";

// Real 192x192 PNG app icon referenced by the web manifest.
export const runtime = "edge";

export function GET() {
  return renderAppIcon(192);
}
