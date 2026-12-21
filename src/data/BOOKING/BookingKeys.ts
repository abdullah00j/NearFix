export const bookingKeys = {
  all: ["bookings"] as const,
  list: (role: string, userId: string) =>
    [...bookingKeys.all, "list", role, userId] as const,
  messages: (bookingId: string) =>
    [...bookingKeys.all, "messages", bookingId] as const,
  incomingMessages: (role: string, userId: string) =>
    [...bookingKeys.all, "incoming-messages", role, userId] as const,
};
