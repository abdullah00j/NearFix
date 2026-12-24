import { useEffect, useMemo, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import CommonPageHeader from "@/components/Pages/COMMONPAGES/Shared/CommonPageHeader";
import ScreenSkeleton from "@/components/common/ScreenSkeleton";
import QueryError from "@/components/common/QueryError";
import NotificationList from "@/components/Pages/COMMONPAGES/Notifications/NotificationList";
import { useCurrentUser } from "@/context/UserContext";
import { useNotifications } from "@/data/NOTIFICATION/NotificationQueries";
import {
  useDeleteNotification,
  useUpdateNotification,
} from "@/data/NOTIFICATION/NotificationMutations";
import {
  useBookings,
  useIncomingBookingMessages,
} from "@/data/BOOKING/BookingQueries";
import type { NotificationItem } from "@/data/NOTIFICATION/NotificationServices";
import { getNotificationPreferences } from "@/lib/notificationPreferences";

function loadIds(key: string, userId?: string) {
  if (!userId) return [];
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(`${key}:${userId}`) ?? "[]",
    );
    return Array.isArray(value)
      ? value.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

export default function NotificationsPage() {
  const { currentUser, role } = useCurrentUser();
  const userId = currentUser?.id ?? "";
  const notificationsQuery = useNotifications(currentUser?.id);
  const isProvider = role?.includes("PROVIDER") ?? false;
  const bookingsQuery = useBookings(
    isProvider ? "PROVIDER" : "CUSTOMER",
    currentUser?.id,
  );
  const incomingMessagesQuery = useIncomingBookingMessages(
    isProvider ? "PROVIDER" : "CUSTOMER",
    currentUser?.id,
  );
  const markNotification = useUpdateNotification(userId);
  const deleteNotification = useDeleteNotification(userId);
  const [readBookingEvents, setReadBookingEvents] = useState<string[]>([]);
  const [dismissedBookingEvents, setDismissedBookingEvents] = useState<
    string[]
  >([]);
  const [preferences, setPreferences] = useState(() =>
    getNotificationPreferences(userId),
  );
  useEffect(() => {
    const refreshPreferences = () =>
      setPreferences(getNotificationPreferences(userId));
    refreshPreferences();
    window.addEventListener(
      "nearfix:notification-preferences-changed",
      refreshPreferences,
    );
    setReadBookingEvents(loadIds("nearfix:read-booking-notifications", userId));
    setDismissedBookingEvents(
      loadIds("nearfix:dismissed-booking-notifications", userId),
    );
    return () =>
      window.removeEventListener(
        "nearfix:notification-preferences-changed",
        refreshPreferences,
      );
  }, [userId]);

  const bookingNotifications = useMemo<NotificationItem[]>(
    () =>
      (bookingsQuery.data ?? [])
        .map<NotificationItem>((booking) => {
          const proposalWaiting = booking.changeStatus === "PENDING";
          const status = proposalWaiting ? "PROPOSED" : booking.status;
          const title = proposalWaiting
            ? "Provider proposed booking changes"
            : isProvider && booking.status === "PENDING"
              ? "New booking request"
              : booking.status === "PENDING"
                ? "Booking request sent"
                : booking.status === "ACCEPTED"
                  ? "Booking confirmed"
                  : booking.status === "IN_PROGRESS"
                    ? "Service in progress"
                    : booking.status === "COMPLETED"
                      ? "Booking completed"
                      : "Booking canceled";
          const id = `booking-${booking.id}-${status}`;
          return {
            id,
            type: "booking",
            title,
            description: `${booking.service} · ${isProvider ? booking.customer : booking.provider} · ${booking.location}`,
            time: proposalWaiting
              ? booking.updatedAt
              : booking.status === "PENDING"
                ? booking.createdAt
                : booking.updatedAt,
            unread: !readBookingEvents.includes(id),
            source: "BOOKING",
            actionUrl: "/bookings",
          };
        })
        .filter((item) => !dismissedBookingEvents.includes(item.id)),
    [bookingsQuery.data, dismissedBookingEvents, isProvider, readBookingEvents],
  );
  const messageNotifications = (incomingMessagesQuery.data ?? [])
    .filter((item) => !dismissedBookingEvents.includes(`message-${item.id}`))
    .map<NotificationItem>((item) => {
      const id = `message-${item.id}`;
      return {
        id,
        type: "message",
        title: `Message from ${item.sender}`,
        description: `${item.service}: ${item.message}`,
        time: item.createdAt,
        unread: !readBookingEvents.includes(id),
        source: "MESSAGE",
        actionUrl: `/chat?bookingId=${encodeURIComponent(item.bookingId)}&otherUserId=${encodeURIComponent(item.otherUserId)}`,
      };
    });
  const notifications = [
    ...(notificationsQuery.data ?? []),
    ...(preferences.bookingUpdates ? bookingNotifications : []),
    ...(preferences.messages ? messageNotifications : []),
  ]
    .filter(
      (item) =>
        (item.type !== "promotion" || preferences.promotions) &&
        (item.type !== "booking" || preferences.bookingUpdates) &&
        (item.type !== "message" || preferences.messages),
    )
    .sort((a, b) => b.time.localeCompare(a.time));
  const markAllAsRead = async () => {
    const persistedUnread = notifications.filter(
      (item) => item.unread && item.source === "MODEL",
    );
    const bookingUnread = notifications
      .filter((item) => item.unread && item.source !== "MODEL")
      .map((item) => item.id);
    const nextRead = [...new Set([...readBookingEvents, ...bookingUnread])];
    setReadBookingEvents(nextRead);
    if (userId)
      localStorage.setItem(
        `nearfix:read-booking-notifications:${userId}`,
        JSON.stringify(nextRead),
      );
    await Promise.all(
      persistedUnread.map((item) =>
        markNotification.mutateAsync({ id: item.id, isRead: true }),
      ),
    );
  };
  const markRead = (id: string) => {
    const notification = notifications.find((item) => item.id === id);
    if (notification?.source !== "MODEL" && notification) {
      const nextRead = [...new Set([...readBookingEvents, id])];
      setReadBookingEvents(nextRead);
      if (userId)
        localStorage.setItem(
          `nearfix:read-booking-notifications:${userId}`,
          JSON.stringify(nextRead),
        );
    } else void markNotification.mutate({ id, isRead: true });
  };
  const dismiss = (id: string) => {
    const notification = notifications.find((item) => item.id === id);
    if (notification?.source !== "MODEL" && notification) {
      const nextDismissed = [...new Set([...dismissedBookingEvents, id])];
      setDismissedBookingEvents(nextDismissed);
      if (userId)
        localStorage.setItem(
          `nearfix:dismissed-booking-notifications:${userId}`,
          JSON.stringify(nextDismissed),
        );
    } else void deleteNotification.mutate(id);
  };

  return (
    <section className="mx-auto max-w-[1000px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <CommonPageHeader
        eyebrow="Stay up to date"
        icon={<Bell size={16} />}
        title="Notifications"
        description="Booking updates, messages, and other account activity."
        action={
          <button
            type="button"
            onClick={() => void markAllAsRead()}
            disabled={
              !notifications.some(({ unread }) => unread) ||
              markNotification.isPending
            }
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-line bg-[var(--panel)] px-3 py-2 text-sm font-medium text-[var(--muted)] transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={16} />
            Mark all as read
          </button>
        }
      />
      {notificationsQuery.isError ||
      bookingsQuery.isError ||
      incomingMessagesQuery.isError ? (
        <QueryError
          message="Some notifications are unavailable. Retry to refresh your inbox."
          retry={() => {
            void notificationsQuery.refetch();
            void bookingsQuery.refetch();
            void incomingMessagesQuery.refetch();
          }}
        />
      ) : notificationsQuery.isLoading ||
        bookingsQuery.isLoading ||
        incomingMessagesQuery.isLoading ? (
        <ScreenSkeleton label="Loading notifications..." />
      ) : (
        <NotificationList
          notifications={notifications}
          onMarkRead={markRead}
          onDismiss={dismiss}
        />
      )}
    </section>
  );
}
