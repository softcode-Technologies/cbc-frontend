// In-app member notifications (Bearer token).

import { getToken } from "./auth";

const base = () => process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

function headers() {
  const token = getToken();
  return {
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export type Notification = {
  id: number;
  type: string;
  title: string;
  body: string | null;
  read: boolean;
  created_at: string;
};

export async function getNotifications(): Promise<{
  data: Notification[];
  unread_count: number;
}> {
  const res = await fetch(`${base()}/api/me/notifications`, { headers: headers() });
  if (!res.ok) throw new Error("unauthorized");
  return res.json();
}

export async function markAllNotificationsRead(): Promise<void> {
  await fetch(`${base()}/api/me/notifications/read`, {
    method: "POST",
    headers: headers(),
  });
}
