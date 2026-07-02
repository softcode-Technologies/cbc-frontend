"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getToken } from "@/lib/auth";
import { getNotifications } from "@/lib/notifications";

// Header bell — only visible to signed-in members. Shows the unread count and
// links to the notifications page. Refreshes on mount and on window focus.
export function NotificationBell() {
  const [signedIn, setSignedIn] = useState(false);
  const [unread, setUnread] = useState(0);

  const refresh = useCallback(async () => {
    if (!getToken()) {
      setSignedIn(false);
      return;
    }
    setSignedIn(true);
    try {
      const { unread_count } = await getNotifications();
      setUnread(unread_count);
    } catch {
      setSignedIn(false); // token invalid/expired
    }
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [refresh]);

  if (!signedIn) return null;

  return (
    <Link
      href="/notifications"
      className="relative rounded-md p-2 text-navy-700 hover:text-navy-900"
      aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3a6 6 0 0 0-6 6v3l-1.5 3h15L18 12V9a6 6 0 0 0-6-6ZM9.5 18a2.5 2.5 0 0 0 5 0"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {unread > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold-500 px-1 text-[10px] font-bold text-navy-900">
          {unread > 9 ? "9+" : unread}
        </span>
      )}
    </Link>
  );
}
