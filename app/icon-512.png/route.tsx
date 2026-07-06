import { renderAppIcon } from "@/lib/appIcon";

// Real 512x512 PNG app icon referenced by the web manifest (also used maskable).
export const runtime = "edge";

export function GET() {
  return renderAppIcon(512);
}
