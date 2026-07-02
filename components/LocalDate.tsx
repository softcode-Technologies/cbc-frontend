"use client";

import { useEffect, useState } from "react";

// Renders an event time in the visitor's local timezone (international requirement,
// plan.md §3). Server renders a stable UTC label; the client upgrades it on mount.
export function LocalDate({ iso }: { iso: string }) {
  const utcLabel = new Date(iso).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
  const [label, setLabel] = useState(`${utcLabel} UTC`);

  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const local = new Date(iso).toLocaleString(undefined, {
      dateStyle: "full",
      timeStyle: "short",
    });
    setLabel(`${local} (${tz})`);
  }, [iso]);

  return <time dateTime={iso}>{label}</time>;
}
