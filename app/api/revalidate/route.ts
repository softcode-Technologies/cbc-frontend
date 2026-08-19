// On-demand cache purge, called by the Laravel admin whenever content changes.
//
// Without this, a delete or edit in the Filament admin only shows up once the
// ISR window in lib/api.ts expires — the page keeps serving the cached copy,
// so a removed event lingers on the public site. Laravel POSTs here on every
// save/delete and the matching tags are dropped immediately.
//
//   POST /api/revalidate
//   x-revalidate-secret: <REVALIDATE_SECRET>
//   { "tags": ["events"], "paths": ["/events"] }

import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SECRET = process.env.REVALIDATE_SECRET ?? "";

export async function POST(request: Request) {
  if (!SECRET) {
    return NextResponse.json(
      { revalidated: false, error: "REVALIDATE_SECRET is not configured" },
      { status: 500 }
    );
  }

  const provided =
    request.headers.get("x-revalidate-secret") ??
    new URL(request.url).searchParams.get("secret") ??
    "";
  if (provided !== SECRET) {
    return NextResponse.json(
      { revalidated: false, error: "Invalid secret" },
      { status: 401 }
    );
  }

  const body = (await request.json().catch(() => ({}))) as {
    tags?: unknown;
    paths?: unknown;
  };
  const asStrings = (value: unknown) =>
    Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];

  // No tags given means "purge everything" — every apiGet carries the "api" tag.
  const tags = asStrings(body.tags);
  const paths = asStrings(body.paths);
  const purged = tags.length > 0 || paths.length > 0 ? tags : ["api"];

  for (const tag of purged) revalidateTag(tag);
  for (const path of paths) revalidatePath(path);

  return NextResponse.json({
    revalidated: true,
    tags: purged,
    paths,
    now: Date.now(),
  });
}
