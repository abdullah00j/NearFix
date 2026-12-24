import { client } from "@/lib/amplify";
import { throwModelErrors } from "@/lib/errors";

export type NotificationType =
  "booking" | "message" | "payment" | "review" | "promotion" | "account";
export type NotificationItem = {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  source: "MODEL" | "BOOKING" | "MESSAGE";
  actionUrl?: string;
};

function notificationType(title: string): NotificationType {
  const value = title.toLowerCase();
  if (
    value.includes("booking") ||
    value.includes("request") ||
    value.includes("service")
  )
    return "booking";
  if (value.includes("message")) return "message";
  if (value.includes("payment") || value.includes("payout")) return "payment";
  if (value.includes("review")) return "review";
  if (
    value.includes("promotion") ||
    value.includes("coupon") ||
    value.includes("offer")
  )
    return "promotion";
  return "account";
}

export async function listNotifications(
  userId: string,
): Promise<NotificationItem[]> {
  const { data, errors } = await client.models.Notification.list({
    filter: { userId: { eq: userId } },
    limit: 300,
  });
  throwModelErrors(errors, "Unable to load notifications.");
  return (data ?? [])
    .filter((item) => item !== null)
    .map((item) => ({
      id: item.id,
      type: notificationType(item.title ?? ""),
      title: item.title || "NearFix update",
      description: item.description || "There’s an update on your account.",
      time: item.createdAt,
      unread: !item.isRead,
      source: "MODEL" as const,
      actionUrl: item.providerId
        ? `/provider-profile/${encodeURIComponent(item.providerId)}`
        : undefined,
    }))
    .sort((a, b) => b.time.localeCompare(a.time));
}

export function observeNotifications(userId: string, onChange: () => void) {
  let hasInitialSync = false;
  return client.models.Notification.observeQuery({
    filter: { userId: { eq: userId } },
  }).subscribe({
    next: ({ isSynced }) => {
      if (!isSynced) return;
      if (!hasInitialSync) {
        hasInitialSync = true;
        return;
      }
      onChange();
    },
  });
}

export async function updateNotification(input: {
  id: string;
  isRead: boolean;
}) {
  const { data, errors } = await client.models.Notification.update(
    input as unknown as Parameters<typeof client.models.Notification.update>[0],
  );
  throwModelErrors(errors, "Unable to update notification.");
  return data;
}

export async function deleteNotification(id: string) {
  const { data, errors } = await client.models.Notification.delete({ id });
  throwModelErrors(errors, "Unable to dismiss notification.");
  return data;
}
