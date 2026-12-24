import { generateClient } from "aws-amplify/data";
import { getUrl } from "aws-amplify/storage";
import type { Schema } from "../../../amplify/data/resource";
import { nonNullRecords, throwModelErrors } from "../../lib/errors";
import type { ProviderApplication } from "./AdminTypes";
import { recordAdminAuditLog } from "./AuditLogServices";

const client = generateClient<Schema>();

export type AdminDashboardData = {
  users: Schema["NearFixUser"]["type"][];
  providers: Schema["NearFixProvider"]["type"][];
  bookings: Schema["Booking"]["type"][];
  categories: Schema["Category"]["type"][];
  services: Schema["ProviderService"]["type"][];
  notifications: Schema["Notification"]["type"][];
  providerApplications: ProviderApplication[];
};

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const [
    usersResult,
    providersResult,
    bookingsResult,
    categoriesResult,
    servicesResult,
    notificationsResult,
    applicationsResult,
  ] = await Promise.all([
    client.models.NearFixUser.list({ limit: 200 }),
    client.models.NearFixProvider.list({ limit: 200 }),
    client.models.Booking.list({ limit: 200 }),
    client.models.Category.list({ limit: 200 }),
    client.models.ProviderService.list({ limit: 200 }),
    client.models.Notification.list({ limit: 200 }),
    client.models.ProviderApplication.list({
      limit: 200,
      authMode: "userPool",
    }),
  ]);

  throwModelErrors(usersResult.errors, "Unable to load customers.");
  throwModelErrors(providersResult.errors, "Unable to load providers.");
  throwModelErrors(bookingsResult.errors, "Unable to load bookings.");
  throwModelErrors(categoriesResult.errors, "Unable to load categories.");
  throwModelErrors(servicesResult.errors, "Unable to load service listings.");
  throwModelErrors(notificationsResult.errors, "Unable to load notifications.");
  throwModelErrors(
    applicationsResult.errors,
    "Unable to load provider applications.",
  );

  const users = nonNullRecords(usersResult.data);
  const usersById = new Map<string, Schema["NearFixUser"]["type"]>(
    users.map((user) => [user.id, user] as const),
  );
  const providerApplications = nonNullRecords(applicationsResult.data)
    .filter(
      (application) =>
        application.applicationStatus === "PENDING" ||
        application.applicationStatus === "REJECTED",
    )
    .map((application) => {
      const user = usersById.get(application.userId);
      return {
        ...application,
        selfie: application.selfie ?? null,
        CNICNumber: application.CNICNumber ?? null,
        CNICNAME: application.CNICNAME ?? null,
        CNICFrontSide: application.CNICFrontSide ?? null,
        CNICBackSide: application.CNICBackSide ?? null,
        owner: application.owner ?? null,
        users: user
          ? {
              id: user.id,
              name: user.name,
              email: user.email,
              profileImage: user.profileImage,
            }
          : null,
      };
    });

  return {
    users,
    providers: nonNullRecords(providersResult.data),
    bookings: nonNullRecords(bookingsResult.data),
    categories: nonNullRecords(categoriesResult.data),
    services: nonNullRecords(servicesResult.data),
    notifications: nonNullRecords(notificationsResult.data),
    providerApplications,
  };
}

export async function updateAdminUserStatus(input: {
  id: string;
  status: "ACTIVE" | "WARNED" | "SUSPENDED";
}) {
  const beforeResult = await client.models.NearFixUser.get({ id: input.id });
  throwModelErrors(
    beforeResult.errors,
    "Unable to load this user before updating.",
  );
  const before = beforeResult.data;
  if (!before) throw new Error("The user could not be found.");
  const result = await client.models.NearFixUser.update(input);
  throwModelErrors(result.errors, "Unable to update this user.");
  if (!result.data) throw new Error("The user status was not updated.");
  if (before.status !== result.data.status) {
    await recordAdminAuditLog({
      action:
        input.status === "SUSPENDED"
          ? "USER_SUSPENDED"
          : input.status === "ACTIVE"
            ? "USER_ACTIVATED"
            : "USER_STATUS_UPDATED",
      entityType: "USER",
      entityId: before.id,
      entityName: before.name,
      oldValues: { status: before.status },
      newValues: { status: result.data.status },
    });
  }
  return result.data;
}

export async function updateAdminUserActiveRole(input: {
  id: string;
  activeRole: "CUSTOMER" | "PROVIDER" | null;
}) {
  const previous = await client.models.NearFixUser.get({ id: input.id });
  throwModelErrors(
    previous.errors,
    "Unable to load user before updating role.",
  );
  if (!previous.data) throw new Error("User not found.");
  const result = await client.models.NearFixUser.update(input);
  throwModelErrors(
    result.errors,
    "Unable to update the user's default workspace.",
  );
  if (!result.data) throw new Error("Default workspace was not updated.");
  if (previous.data.activeRole !== result.data.activeRole) {
    await recordAdminAuditLog({
      action: "USER_ROLE_UPDATED",
      entityType: "USER",
      entityId: result.data.id,
      entityName: result.data.name,
      oldValues: { activeRole: previous.data.activeRole },
      newValues: { activeRole: result.data.activeRole },
      metadata: {
        description:
          "Default workspace role; Cognito permissions are unchanged.",
      },
    });
  }
  return result.data;
}

export async function createAdminCategory(name: string) {
  const input = { name, isActive: true } as unknown as Parameters<
    typeof client.models.Category.create
  >[0];
  const result = await client.models.Category.create(input);
  throwModelErrors(result.errors, "Unable to create this category.");
  if (!result.data) throw new Error("The category was not created.");
  await recordAdminAuditLog({
    action: "CATEGORY_CREATED",
    entityType: "CATEGORY",
    entityId: result.data.id,
    entityName: result.data.name,
    newValues: { name: result.data.name, isActive: result.data.isActive },
  });
  return result.data;
}

export async function updateAdminCategory(input: {
  id: string;
  isActive: boolean;
}) {
  const beforeResult = await client.models.Category.get({ id: input.id });
  throwModelErrors(
    beforeResult.errors,
    "Unable to load this category before updating.",
  );
  const before = beforeResult.data;
  if (!before) throw new Error("The category could not be found.");
  const result = await client.models.Category.update(
    input as unknown as Parameters<typeof client.models.Category.update>[0],
  );
  throwModelErrors(result.errors, "Unable to update this category.");
  if (!result.data) throw new Error("The category was not updated.");
  await recordAdminAuditLog({
    action: "CATEGORY_UPDATED",
    entityType: "CATEGORY",
    entityId: result.data.id,
    entityName: result.data.name,
    oldValues: { isActive: before.isActive },
    newValues: { isActive: result.data.isActive },
  });
  return result.data;
}

export async function updateAdminService(input: {
  id: string;
  isActive: boolean;
}) {
  const beforeResult = await client.models.ProviderService.get({
    id: input.id,
  });
  throwModelErrors(
    beforeResult.errors,
    "Unable to load this service before updating.",
  );
  const before = beforeResult.data;
  if (!before) throw new Error("The service listing could not be found.");
  const result = await client.models.ProviderService.update(
    input as unknown as Parameters<
      typeof client.models.ProviderService.update
    >[0],
  );
  throwModelErrors(result.errors, "Unable to update this service.");
  if (!result.data) throw new Error("The service listing was not updated.");
  await recordAdminAuditLog({
    action: "SERVICE_UPDATED",
    entityType: "SERVICE",
    entityId: result.data.id,
    entityName: result.data.category,
    oldValues: {
      isActive: before.isActive,
      price: before.price,
      category: before.category,
    },
    newValues: {
      isActive: result.data.isActive,
      price: result.data.price,
      category: result.data.category,
    },
  });
  return result.data;
}

export async function updateAdminBookingStatus(input: {
  id: string;
  status: "PENDING" | "ACCEPTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELED";
}) {
  const previous = await client.models.Booking.get({ id: input.id });
  throwModelErrors(previous.errors, "Unable to load booking before updating.");
  if (!previous.data) throw new Error("Booking not found.");
  const result = await client.models.Booking.update(
    input as unknown as Parameters<typeof client.models.Booking.update>[0],
  );
  throwModelErrors(result.errors, "Unable to update booking.");
  if (!result.data) throw new Error("Booking status was not updated.");
  if (previous.data.status !== result.data.status) {
    await recordAdminAuditLog({
      action: "BOOKING_STATUS_UPDATED",
      entityType: "BOOKING",
      entityId: result.data.id,
      entityName: result.data.id,
      oldValues: { status: previous.data.status },
      newValues: { status: result.data.status },
    });
  }
  return result.data;
}

export async function updateAdminProviderArea(input: {
  id: string;
  serviceArea: string;
}) {
  const previous = await client.models.NearFixProvider.get({ id: input.id });
  throwModelErrors(previous.errors, "Unable to load provider before updating.");
  if (!previous.data) throw new Error("Provider profile not found.");
  const result = await client.models.NearFixProvider.update({
    id: input.id,
    serviceArea: input.serviceArea.trim(),
  });
  throwModelErrors(result.errors, "Unable to update service area.");
  if (!result.data) throw new Error("Service area was not updated.");
  await recordAdminAuditLog({
    action: "PROVIDER_AREA_UPDATED",
    entityType: "PROVIDER",
    entityId: result.data.id,
    entityName: result.data.businessName || result.data.id,
    oldValues: { serviceArea: previous.data.serviceArea },
    newValues: { serviceArea: result.data.serviceArea },
  });
  return result.data;
}

export async function deleteAdminReview(id: string) {
  const previous = await client.models.Reviews.get({ id });
  throwModelErrors(previous.errors, "Unable to load review before removing.");
  if (!previous.data) throw new Error("Review not found.");
  const result = await client.models.Reviews.delete({ id });
  throwModelErrors(result.errors, "Unable to remove review.");
  await recordAdminAuditLog({
    action: "REVIEW_DELETED",
    entityType: "REVIEW",
    entityId: id,
    entityName: `Review by ${previous.data.reviewerId}`,
    oldValues: {
      rating: previous.data.rating,
      comment: previous.data.comment,
      bookingId: previous.data.bookingId,
    },
  });
  return result.data;
}

export async function markAdminNotificationRead(id: string) {
  const result = await client.models.Notification.update({
    id,
    isRead: true,
  } as unknown as Parameters<typeof client.models.Notification.update>[0]);
  throwModelErrors(result.errors, "Unable to update this notification.");
  if (!result.data) throw new Error("The notification was not updated.");
  return result.data;
}

export async function reviewProviderApplication(input: {
  applicationId: string;
  applicationStatus: "APPROVED" | "REJECTED";
}) {
  const result = await client.mutations.reviewProviderApplication(input);
  throwModelErrors(result.errors, "Unable to update provider application.");
  if (!result.data) {
    throw new Error("The provider application status was not updated.");
  }
  return result.data;
}

export function observeAdminProviderApplications(
  onItems: (items: Schema["ProviderApplication"]["type"][]) => void,
  onError?: (error: Error) => void,
) {
  return client.models.ProviderApplication.observeQuery({
    authMode: "userPool",
  }).subscribe({
    next: ({ items }) => onItems(items),
    error: (error: unknown) =>
      onError?.(
        error instanceof Error
          ? error
          : new Error("Unable to observe provider applications."),
      ),
  });
}

export async function getAdminDocumentUrl(path: string) {
  const { url } = await getUrl({ path, options: { expiresIn: 60 } });
  return url.toString();
}
