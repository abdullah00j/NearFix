import { fetchAuthSession, getCurrentUser } from "aws-amplify/auth";
import { getUrl, uploadData } from "aws-amplify/storage";
import { client } from "@/lib/amplify";
import { throwModelErrors } from "@/lib/errors";

import { nearFixCommand } from "./NearFixCommand";
export type BookingRole = "CUSTOMER" | "PROVIDER";
export type BookingStatus =
  "PENDING" | "ACCEPTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELED";
export type BookingRecord = {
  id: string;
  serviceId: string;
  service: string;
  description: string;
  customer: string;
  provider: string;
  customerId: string;
  providerUserId: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  location: string;
  price: number;
  status: BookingStatus;
  changeStatus: "NONE" | "PENDING" | "REJECTED";
  proposedDate?: string | null;
  proposedLocation?: string | null;
  proposedPrice?: number | null;
  proposalNote?: string | null;
  photos: string[];
  canceledReason?: string | null;
  arrivedAt?: string | null;
};

export async function createBooking(input: {
  userId: string;
  providerUserId: string;
  providerId: string;
  providerServiceId: string;
  description: string;
  location: string;
  scheduledAt: string;
  agreedPrice: number;
  photos: string[];
  requestId: string;
}) {
  const id = await nearFixCommand("CREATE_BOOKING", {
    serviceId: input.providerServiceId,
    location: input.location,
    description: input.description,
    scheduledAt: input.scheduledAt,
    photos: input.photos,
    requestId: input.requestId,
  });
  const { data, errors } = await client.models.Booking.get({ id });
  throwModelErrors(errors, "Unable to load the booking.");
  if (!data) throw new Error("Booking not found after creation.");
  return data;
}

export async function listBookings(
  role: BookingRole,
  userId: string,
): Promise<BookingRecord[]> {
  const bookingResult =
    role === "PROVIDER"
      ? await client.models.Booking.list({
          filter: { providerUserId: { eq: userId } },
          limit: 200,
        })
      : await client.models.Booking.list({
          filter: { userId: { eq: userId } },
          limit: 200,
        });
  throwModelErrors(bookingResult.errors, "Unable to load bookings.");
  const rows = (bookingResult.data ?? []).filter((booking) => booking !== null);
  const [usersResult, providersResult, servicesResult] = await Promise.all([
    client.models.NearFixUser.list({
      limit: 500,
      selectionSet: ["id", "name"] as const,
    }),
    client.models.NearFixProvider.list({
      limit: 500,
      selectionSet: ["id", "userId", "businessName"] as const,
    }),
    client.models.ProviderService.list({
      limit: 500,
      selectionSet: ["id", "category"] as const,
    }),
  ]);
  throwModelErrors(usersResult.errors, "Unable to load booking participants.");
  throwModelErrors(providersResult.errors, "Unable to load booking providers.");
  throwModelErrors(servicesResult.errors, "Unable to load booking services.");
  const users = new Map(
    (usersResult.data ?? [])
      .filter((item) => item !== null)
      .map((item) => [item.id, item.name]),
  );
  const providers = new Map(
    (providersResult.data ?? [])
      .filter((item) => item !== null)
      .map((item) => [item.id, item]),
  );
  const services = new Map(
    (servicesResult.data ?? [])
      .filter((item) => item !== null)
      .map((item) => [item.id, item.category]),
  );

  return Promise.all(
    rows.map(async (booking) => ({
      id: booking.id,
      serviceId: booking.providerServiceId,
      service: services.get(booking.providerServiceId) ?? "Service",
      description: booking.description ?? "",
      customer: users.get(booking.userId) ?? "Customer",
      provider: providers.get(booking.providerId)?.businessName ?? "Provider",
      customerId: booking.userId,
      providerUserId: booking.providerUserId,
      date: booking.scheduledAt ?? booking.createdAt,
      createdAt: booking.createdAt,
      updatedAt: booking.updatedAt,
      location: booking.location,
      price: booking.agreedPrice,
      status: (booking.status ?? "PENDING") as BookingStatus,
      changeStatus: booking.changeStatus ?? "NONE",
      proposedDate: booking.proposedScheduledAt,
      proposedLocation: booking.proposedLocation,
      proposedPrice: booking.proposedPrice,
      proposalNote: booking.proposalNote,
      canceledReason: booking.canceledReason,
      arrivedAt: booking.arrivedAt,
      photos: await Promise.all(
        (booking.photos ?? []).map(async (path) => {
          try {
            return (
              await getUrl({ path, options: { expiresIn: 3600 } })
            ).url.toString();
          } catch {
            return "";
          }
        }),
      ).then((paths) => paths.filter(Boolean)),
    })),
  ).then((items) => items.sort((a, b) => b.date.localeCompare(a.date)));
}

export function observeBookings(
  role: BookingRole,
  userId: string,
  onChange: () => void,
) {
  const filter =
    role === "PROVIDER"
      ? { providerUserId: { eq: userId } }
      : { userId: { eq: userId } };
  let hasInitialSync = false;
  return client.models.Booking.observeQuery({ filter }).subscribe({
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

export function observeBookingAlerts(
  role: BookingRole,
  userId: string,
  onAlert: (message: string) => void,
) {
  const filter =
    role === "PROVIDER"
      ? { providerUserId: { eq: userId } }
      : { userId: { eq: userId } };
  let hasInitialSync = false;
  const known = new Map<string, string>();
  return client.models.Booking.observeQuery({ filter }).subscribe({
    next: ({ items, isSynced }) => {
      if (!isSynced) return;
      if (!hasInitialSync) {
        items.forEach((booking) => {
          if (booking)
            known.set(booking.id, `${booking.status}:${booking.changeStatus}`);
        });
        hasInitialSync = true;
        return;
      }
      for (const booking of items) {
        if (!booking) continue;
        const previous = known.get(booking.id);
        const current = `${booking.status}:${booking.changeStatus}`;
        if (role === "PROVIDER" && !previous && booking.status === "PENDING") {
          onAlert("A customer sent you a new booking request.");
        }
        if (
          role === "CUSTOMER" &&
          booking.changeStatus === "PENDING" &&
          !previous?.endsWith(":PENDING")
        ) {
          onAlert("Your provider proposed booking changes for your approval.");
        }
        known.set(booking.id, current);
      }
    },
  });
}

export async function uploadBookingPhoto(file: File) {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > 8 * 1024 * 1024)
    throw new Error("Each image must be 8 MB or smaller.");
  const { identityId } = await fetchAuthSession();
  if (!identityId)
    throw new Error("Your session is not ready for image uploads.");
  const path = `booking-attachments/${identityId}/${crypto.randomUUID()}-${encodeURIComponent(file.name)}`;
  await uploadData({ path, data: file, options: { contentType: file.type } })
    .result;
  return path;
}

export async function proposeBookingChange(input: {
  id: string;
  scheduledAt: string;
  location: string;
  price: number;
  note: string;
  expectedUpdatedAt?: string;
}) {
  if (
    !input.location.trim() ||
    !Number.isFinite(input.price) ||
    input.price < 0
  )
    throw new Error("Enter a valid location and fare.");
  const { data: booking, errors } = await client.models.Booking.get({
    id: input.id,
  });
  throwModelErrors(errors, "Unable to load booking.");
  if (!booking) throw new Error("Booking not found.");
  const id = await nearFixCommand("BOOKING_ACTION", {
    bookingId: input.id,
    expectedUpdatedAt: input.expectedUpdatedAt ?? booking.updatedAt,
    action: "PROPOSE",
    scheduledAt: input.scheduledAt,
    location: input.location,
    price: input.price,
    note: input.note,
  });
  return (await client.models.Booking.get({ id })).data;
}

export async function respondToBookingChange(input: {
  id: string;
  allow: boolean;
  expectedUpdatedAt?: string;
}) {
  const { data: booking, errors: readErrors } = await client.models.Booking.get(
    { id: input.id },
  );
  throwModelErrors(readErrors, "Unable to load this booking.");
  if (!booking || booking.changeStatus !== "PENDING")
    throw new Error("There is no pending change request.");
  const id = await nearFixCommand("BOOKING_ACTION", {
    bookingId: booking.id,
    expectedUpdatedAt: input.expectedUpdatedAt ?? booking.updatedAt,
    action: input.allow ? "APPROVE" : "REJECT",
  });
  return (await client.models.Booking.get({ id })).data;
}

export async function updateBookingStatus(input: {
  id: string;
  status: BookingStatus | "ARRIVED";
  expectedUpdatedAt?: string;
}) {
  const { data: booking, errors } = await client.models.Booking.get({
    id: input.id,
  });
  throwModelErrors(errors, "Unable to load booking.");
  if (!booking) throw new Error("Booking not found.");
  const { userId } = await getCurrentUser();
  const action =
    input.status === "ARRIVED"
      ? "ARRIVE"
      : input.status === "ACCEPTED"
        ? "ACCEPT"
        : input.status === "IN_PROGRESS"
          ? "START"
          : input.status === "COMPLETED"
            ? "COMPLETE"
            : input.status === "CANCELED"
              ? booking.providerUserId === userId
                ? "DECLINE"
                : "CANCEL"
              : null;
  if (!action) throw new Error("Unsupported booking status.");
  const id = await nearFixCommand("BOOKING_ACTION", {
    bookingId: booking.id,
    expectedUpdatedAt: input.expectedUpdatedAt ?? booking.updatedAt,
    action,
  });
  return (await client.models.Booking.get({ id })).data;
}

export async function listBookingMessages(bookingId: string) {
  const messageModel = client.models.BookingMessage;
  if (!messageModel) return [];
  const { data, errors } = await messageModel.list({
    filter: { bookingId: { eq: bookingId } },
    limit: 500,
  });
  throwModelErrors(errors, "Unable to load booking messages.");
  return (data ?? [])
    .filter((message) => message !== null)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export function observeBookingMessages(
  bookingId: string,
  onChange: () => void,
) {
  const messageModel = client.models.BookingMessage;
  if (!messageModel) return { unsubscribe: () => undefined };
  let hasInitialSync = false;
  return messageModel
    .observeQuery({
      filter: { bookingId: { eq: bookingId } },
    })
    .subscribe({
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

export async function listIncomingBookingMessages(
  role: BookingRole,
  userId: string,
) {
  const messageModel = client.models.BookingMessage;
  if (!messageModel) return [];
  const [bookings, messageResult] = await Promise.all([
    listBookings(role, userId),
    messageModel.list({
      filter: { recipientId: { eq: userId } },
      limit: 500,
    }),
  ]);
  throwModelErrors(
    messageResult.errors,
    "Unable to load message notifications.",
  );
  const bookingsById = new Map(
    bookings.map((booking) => [booking.id, booking]),
  );
  return (messageResult.data ?? [])
    .filter((message) => message !== null)
    .flatMap((message) => {
      const booking = bookingsById.get(message.bookingId);
      if (!booking) return [];
      return [
        {
          id: message.id,
          bookingId: booking.id,
          service: booking.service,
          sender:
            message.senderId === booking.customerId
              ? booking.customer
              : booking.provider,
          message: message.message,
          createdAt: message.createdAt,
          otherUserId: message.senderId,
        },
      ];
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function observeIncomingBookingMessages(
  userId: string,
  onChange: () => void,
) {
  const messageModel = client.models.BookingMessage;
  if (!messageModel) return { unsubscribe: () => undefined };
  let hasInitialSync = false;
  return messageModel
    .observeQuery({
      filter: { recipientId: { eq: userId } },
    })
    .subscribe({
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

export async function sendBookingMessage(input: {
  bookingId: string;
  senderId: string;
  recipientId: string;
  message: string;
}) {
  const messageModel = client.models.BookingMessage;
  if (!messageModel) {
    throw new Error(
      "Booking messages are unavailable until the latest backend schema is deployed.",
    );
  }
  const message = input.message.trim();
  if (!message) throw new Error("Write a message first.");
  const id = await nearFixCommand("MESSAGE", {
    bookingId: input.bookingId,
    message,
  });
  return (await messageModel.get({ id })).data;
}
