export type NotificationPreferences = {
  bookingUpdates: boolean;
  messages: boolean;
  promotions: boolean;
};

const defaultPreferences: NotificationPreferences = {
  bookingUpdates: true,
  messages: true,
  promotions: false,
};

export function getNotificationPreferences(userId?: string): NotificationPreferences {
  try {
    const saved = localStorage.getItem(
      `nearfix:notification-preferences:${userId ?? "guest"}`,
    );
    if (!saved) return defaultPreferences;
    const parsed: unknown = JSON.parse(saved);
    if (
      typeof parsed === "object" && parsed !== null &&
      "bookingUpdates" in parsed && typeof parsed.bookingUpdates === "boolean" &&
      "messages" in parsed && typeof parsed.messages === "boolean" &&
      "promotions" in parsed && typeof parsed.promotions === "boolean"
    ) {
      return {
        bookingUpdates: parsed.bookingUpdates,
        messages: parsed.messages,
        promotions: parsed.promotions,
      };
    }
  } catch {
    return defaultPreferences;
  }
  return defaultPreferences;
}

export function notifyNotificationPreferencesChanged() {
  window.dispatchEvent(new Event("nearfix:notification-preferences-changed"));
}
