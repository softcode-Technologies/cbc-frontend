"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { LocalDate } from "@/components/LocalDate";
import { getToken } from "@/lib/auth";
import {
  getNotifications,
  markAllNotificationsRead,
  type Notification,
} from "@/lib/notifications";

export default function NotificationsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Notification[]>([]);
  const [status, setStatus] = useState<"loading" | "ready">("loading");

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login?redirect=/notifications");
      return;
    }
    getNotifications()
      .then(({ data }) => {
        setItems(data);
        setStatus("ready");
      })
      .catch(() => router.replace("/login?redirect=/notifications"));
  }, [router]);

  async function markRead() {
    await markAllNotificationsRead();
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  if (status === "loading") {
    return <Container className="py-28 text-center text-navy-600">Loading…</Container>;
  }

  const hasUnread = items.some((n) => !n.read);

  return (
    <>
      <PageHero eyebrow="Member area" title="Notifications" />
      <section className="py-16">
        <Container className="max-w-2xl">
          {items.length > 0 && (
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={markRead}
                disabled={!hasUnread}
                className="text-sm font-semibold text-gold-600 hover:underline disabled:text-navy-400 disabled:no-underline"
              >
                Mark all as read
              </button>
            </div>
          )}

          {items.length === 0 ? (
            <p className="text-navy-600">You have no notifications yet.</p>
          ) : (
            <ul className="divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white">
              {items.map((n) => (
                <li
                  key={n.id}
                  className={`flex gap-3 p-4 ${n.read ? "" : "bg-navy-50/60"}`}
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      n.read ? "bg-navy-100" : "bg-gold-500"
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-navy-900">{n.title}</p>
                    {n.body && <p className="mt-0.5 text-sm text-navy-700">{n.body}</p>}
                    <p className="mt-1 text-xs text-navy-500">
                      <LocalDate iso={n.created_at} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
