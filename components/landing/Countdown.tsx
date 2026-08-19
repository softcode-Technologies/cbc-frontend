"use client";

import { useEffect, useState } from "react";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };

function remainingUntil(target: number): Remaining | null {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  const totalSeconds = Math.floor(ms / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/**
 * Live countdown to the session. The first render is deliberately blank
 * (em-dashes) because the server has no idea what "now" is in the visitor's
 * browser — filling it in after mount keeps the markup hydration-safe and the
 * layout stable.
 */
export function Countdown({
  startsAt,
  endsAt,
  tone = "dark",
}: {
  startsAt: string;
  endsAt?: string | null;
  tone?: "dark" | "light";
}) {
  const target = new Date(startsAt).getTime();
  const finish = endsAt ? new Date(endsAt).getTime() : target + 2 * 60 * 60 * 1000;

  const [left, setLeft] = useState<Remaining | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (Number.isNaN(target)) return;
    const tick = () => {
      setLeft(remainingUntil(target));
      setMounted(true);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (Number.isNaN(target)) return null;

  const live = mounted && !left && Date.now() < finish;
  const over = mounted && !left && Date.now() >= finish;

  const shell =
    tone === "dark"
      ? "border-white/15 bg-white/[0.07] text-white"
      : "border-navy-100 bg-white text-navy-900 shadow-sm";
  const labelTone = tone === "dark" ? "text-white/55" : "text-navy-600";

  if (over) {
    return (
      <p className={`text-sm font-medium ${tone === "dark" ? "text-white/70" : "text-navy-700"}`}>
        This session has now taken place — register to be first to hear about the next one.
      </p>
    );
  }

  if (live) {
    return (
      <p className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-4 py-2 text-sm font-bold text-navy-900">
        <span className="lp-pulse h-2 w-2 rounded-full bg-navy-900" aria-hidden="true" />
        Happening now — join us
      </p>
    );
  }

  const units: Array<[string, number | null]> = [
    ["Days", left?.days ?? null],
    ["Hours", left?.hours ?? null],
    ["Minutes", left?.minutes ?? null],
    ["Seconds", left?.seconds ?? null],
  ];

  return (
    <div
      className="grid w-full max-w-md grid-cols-4 gap-2 sm:gap-3"
      role="timer"
      aria-live="off"
      aria-label="Time remaining until the session begins"
    >
      {units.map(([label, value]) => (
        <div
          key={label}
          className={`rounded-2xl border px-1 py-3 text-center backdrop-blur sm:py-4 ${shell}`}
        >
          <div className="font-serif text-2xl font-bold tabular-nums sm:text-4xl">
            {value === null ? "––" : String(value).padStart(2, "0")}
          </div>
          <div className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px] ${labelTone}`}>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
