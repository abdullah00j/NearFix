// Adapter for the currently deployed development API. These are client-side
// safeguards; production ownership and business rules must be enforced server-side.
import { generateClient } from "aws-amplify/api";
import { getCurrentUser, fetchAuthSession } from "aws-amplify/auth";
import {
  bookingPatch,
  otherParticipant,
  type LifecycleBooking,
  type BookingAction,
  type Proposal,
} from "@/lib/bookingLifecycle";
import { validRoles, type Role } from "@/lib/roles";
type Client = {
  graphql(input: {
    query: string;
    variables: Record<string, unknown>;
    authMode: "userPool";
  }): Promise<{ data?: unknown; errors?: readonly { message: string }[] }>;
};
async function gql<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  const client = generateClient() as unknown as Client;
  const result = await client.graphql({
    query,
    variables,
    authMode: "userPool",
  });
  if (result.errors?.length)
    throw new Error(result.errors.map((x) => x.message).join("; "));
  if (!result.data) throw new Error("The backend did not return a result.");
  return result.data as T;
}
const str = (value: unknown, label: string, max = 2000) => {
  if (typeof value !== "string" || !value.trim() || value.length > max)
    throw new Error(`${label} is required or invalid.`);
  return value.trim();
};
const optional = (value: unknown, max = 2000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";
const int = (value: unknown, label: string, min: number, max: number) => {
  if (
    typeof value !== "number" ||
    !Number.isInteger(value) ||
    value < min ||
    value > max
  )
    throw new Error(`${label} is invalid.`);
  return value;
};
type Booking = LifecycleBooking & {
  id: string;
  providerId: string;
  providerServiceId: string;
  updatedAt: string;
  description?: string | null;
};
const bookingFields =
  "id userId providerUserId providerId providerServiceId status changeStatus arrivedAt scheduledAt location description agreedPrice proposedScheduledAt proposedLocation proposedPrice updatedAt";
async function getBooking(id: string) {
  const { getBooking } = await gql<{ getBooking: Booking | null }>(
    `query CommandBooking($id:ID!){getBooking(id:$id){${bookingFields}}}`,
    { id },
  );
  if (!getBooking) throw new Error("Booking unavailable.");
  return getBooking;
}
function participantRole(
  roles: Role[],
  id: string,
  booking: Booking,
): "CUSTOMER" | "PROVIDER" {
  if (booking.userId === id && roles.includes("CUSTOMER")) return "CUSTOMER";
  if (booking.providerUserId === id && roles.includes("PROVIDER"))
    return "PROVIDER";
  throw new Error("Not an assigned booking participant.");
}
function requireRole(roles: Role[], role: Role) {
  if (!roles.includes(role))
    throw new Error("Your role cannot perform this action.");
}
type Provider = {
  id: string;
  userId: string;
  verificationStatus: string;
  availabilityStatus: string;
};
type Service = {
  id: string;
  providerId: string;
  price: number;
  isActive: boolean | null;
  updatedAt: string;
  provider?: Provider | null;
};
const providerFields = "id userId verificationStatus availabilityStatus";
async function readProvider(id: string) {
  const { getNearFixProvider } = await gql<{
    getNearFixProvider: Provider | null;
  }>(
    `query CommandProvider($id:ID!){getNearFixProvider(id:$id){${providerFields}}}`,
    { id },
  );
  if (!getNearFixProvider) throw new Error("Provider unavailable.");
  return getNearFixProvider;
}
async function readService(id: string) {
  const { getProviderService } = await gql<{
    getProviderService: Service | null;
  }>(
    `query CommandService($id:ID!){getProviderService(id:$id){id providerId price isActive updatedAt provider{${providerFields}}}}`,
    { id },
  );
  if (!getProviderService) throw new Error("Service unavailable.");
  return getProviderService;
}
function checkedProvider(provider: Provider, id: string) {
  if (provider.userId !== id || provider.verificationStatus !== "APPROVED")
    throw new Error("Approved provider ownership required.");
}
function serviceFields(payload: Record<string, unknown>) {
  const pricingType = str(payload.pricingType, "Pricing unit", 30);
  if (!["PER_TASK", "PER_HOUR", "PER_DAY", "PER_PRODUCT"].includes(pricingType))
    throw new Error("Invalid pricing unit.");
  const images = payload.images ?? [];
  if (
    !Array.isArray(images) ||
    images.length > 8 ||
    images.some(
      (x) =>
        typeof x !== "string" ||
        x.length > 500 ||
        !x.startsWith("provider-services/"),
    )
  )
    throw new Error("Invalid listing photo paths.");
  return {
    category: str(payload.category, "Category", 80),
    description: optional(payload.description),
    price: int(payload.price, "Price", 0, 2147483647),
    pricingType,
    ProductImages: images,
  };
}
async function mutateId(
  root: string,
  query: string,
  variables: Record<string, unknown>,
) {
  const result = await gql<Record<string, { id: string } | null>>(
    query,
    variables,
  );
  const id = result[root]?.id;
  if (!id) throw new Error("The change was not confirmed.");
  return id;
}
export async function nearFixCommand(
  action: string,
  payload: Record<string, unknown>,
): Promise<string> {
  const [user, session] = await Promise.all([
    getCurrentUser(),
    fetchAuthSession(),
  ]);
  const actor = user.userId;
  const roles = validRoles(session.tokens?.idToken?.payload["cognito:groups"]);
  if (!session.tokens || !roles.length) throw new Error("Sign in to continue.");
  if (action === "CREATE_BOOKING") {
    requireRole(roles, "CUSTOMER");
    const service = await readService(
      str(payload.serviceId, "Service ID", 200),
    );
    const provider = service.provider;
    if (
      !service.isActive ||
      !provider ||
      provider.verificationStatus !== "APPROVED" ||
      provider.availabilityStatus !== "ONLINE" ||
      provider.userId === actor
    )
      throw new Error("This service is not currently available.");
    const when = str(payload.scheduledAt, "Date", 50);
    if (!Number.isFinite(Date.parse(when)) || Date.parse(when) <= Date.now())
      throw new Error("Choose a future appointment.");
    const requestId = str(payload.requestId, "Request ID", 100);
    if (!/^[A-Za-z0-9_-]{16,100}$/.test(requestId))
      throw new Error("Invalid request ID.");
    const id = `booking-${requestId}`;
    const description = str(payload.description, "Description"),
      location = str(payload.location, "Location", 300),
      scheduledAt = new Date(when).toISOString();
    const input = {
      id,
      userId: actor,
      providerUserId: provider.userId,
      providerId: provider.id,
      providerServiceId: service.id,
      agreedPrice: service.price,
      description,
      location,
      scheduledAt,
      status: "PENDING",
      changeStatus: "NONE",
      photos: [],
    };
    try {
      return await mutateId(
        "createBooking",
        "mutation RequestBooking($input:CreateBookingInput!){createBooking(input:$input){id}}",
        { input },
      );
    } catch (error) {
      const old = await getBooking(id).catch(() => null);
      if (
        old?.userId === actor &&
        old.providerServiceId === service.id &&
        old.location === location &&
        old.description === description &&
        old.scheduledAt === scheduledAt
      )
        return id;
      throw error;
    }
  }
  if (action === "BOOKING_ACTION") {
    const b = await getBooking(str(payload.bookingId, "Booking ID", 200)),
      role = participantRole(roles, actor, b);
    if (payload.expectedUpdatedAt !== b.updatedAt)
      throw new Error(
        "Booking changed. Refresh and review the latest details.",
      );
    const operation = str(payload.action, "Action", 20) as BookingAction;
    const proposal: Proposal | undefined =
      operation === "PROPOSE"
        ? {
            scheduledAt: str(payload.scheduledAt, "Date", 50),
            location: str(payload.location, "Location", 300),
            price: int(payload.price, "Price", 0, 2147483647),
            note: optional(payload.note, 1000),
          }
        : undefined;
    const patch = bookingPatch(b, role, actor, operation, proposal);
    return mutateId(
      "updateBooking",
      "mutation BookingAction($input:UpdateBookingInput!,$condition:ModelBookingConditionInput){updateBooking(input:$input,condition:$condition){id}}",
      {
        input: { id: b.id, ...patch },
        condition: {
          updatedAt: { eq: b.updatedAt },
          [role === "CUSTOMER" ? "userId" : "providerUserId"]: { eq: actor },
        },
      },
    );
  }
  if (action === "MESSAGE") {
    const b = await getBooking(str(payload.bookingId, "Booking ID", 200));
    participantRole(roles, actor, b);
    return mutateId(
      "createBookingMessage",
      "mutation Message($input:CreateBookingMessageInput!){createBookingMessage(input:$input){id}}",
      {
        input: {
          bookingId: b.id,
          senderId: actor,
          recipientId: otherParticipant(b, actor),
          message: str(payload.message, "Message"),
        },
      },
    );
  }
  if (action === "REVIEW") {
    requireRole(roles, "CUSTOMER");
    const b = await getBooking(str(payload.bookingId, "Booking ID", 200));
    if (b.userId !== actor || b.status !== "COMPLETED")
      throw new Error("Only your completed bookings can be reviewed.");
    const { listReviews } = await gql<{
      listReviews: { items: { id: string }[] };
    }>(
      "query ExistingReview($filter:ModelReviewsFilterInput){listReviews(filter:$filter){items{id}}}",
      { filter: { reviewerId: { eq: actor }, bookingId: { eq: b.id } } },
    );
    if (listReviews?.items?.some(Boolean))
      throw new Error("You already reviewed this booking.");
    return mutateId(
      "createReviews",
      "mutation Review($input:CreateReviewsInput!){createReviews(input:$input){id}}",
      {
        input: {
          id: `customer-review-${b.id}`,
          bookingId: b.id,
          reviewerId: actor,
          revieweeId: b.providerId,
          rating: int(payload.rating, "Rating", 1, 5),
          comment: optional(payload.comment) || null,
          type: "CUSTOMER_TO_PROVIDER",
        },
      },
    );
  }
  if (action === "SUPPORT") {
    const role = payload.role;
    if (role !== "CUSTOMER" && role !== "PROVIDER")
      throw new Error("Invalid support role.");
    requireRole(roles, role);
    const complaint = str(payload.complaint, "Complaint", 5000);
    if (complaint.length < 10)
      throw new Error("Describe your issue in at least 10 characters.");
    return mutateId(
      "createSupport",
      "mutation Ticket($input:CreateSupportInput!){createSupport(input:$input){id}}",
      {
        input: {
          userId: actor,
          submitterRole: role,
          complaint,
          status: "OPEN",
        },
      },
    );
  }
  if (action === "CREATE_SERVICE") {
    requireRole(roles, "PROVIDER");
    const provider = await readProvider(
      str(payload.providerId, "Provider ID", 200),
    );
    checkedProvider(provider, actor);
    return mutateId(
      "createProviderService",
      "mutation CreateListing($input:CreateProviderServiceInput!){createProviderService(input:$input){id}}",
      {
        input: {
          providerId: provider.id,
          isActive: true,
          ...serviceFields(payload),
        },
      },
    );
  }
  if (action === "UPDATE_SERVICE" || action === "SET_LISTING_VISIBILITY") {
    requireRole(roles, "PROVIDER");
    const listing = await readService(
      str(payload.serviceId, "Service ID", 200),
    );
    const provider =
      listing.provider ?? (await readProvider(listing.providerId));
    checkedProvider(provider, actor);
    if (payload.expectedUpdatedAt !== listing.updatedAt)
      throw new Error("Listing changed. Refresh to review.");
    const patch =
      action === "UPDATE_SERVICE"
        ? serviceFields(payload)
        : { isActive: payload.isActive === true };
    return mutateId(
      "updateProviderService",
      "mutation Listing($input:UpdateProviderServiceInput!,$condition:ModelProviderServiceConditionInput){updateProviderService(input:$input,condition:$condition){id}}",
      {
        input: { id: listing.id, ...patch },
        condition: {
          providerId: { eq: provider.id },
          updatedAt: { eq: listing.updatedAt },
        },
      },
    );
  }
  if (action === "TOGGLE_FAVOURITE") {
    requireRole(roles, "CUSTOMER");
    const serviceId = str(payload.serviceId, "Service ID", 200);
    if (payload.existingId) {
      const id = str(payload.existingId, "Favourite ID", 200);
      const { getFavourite } = await gql<{
        getFavourite: {
          id: string;
          userId: string;
          providerService: string;
        } | null;
      }>(
        "query OwnFavourite($id:ID!){getFavourite(id:$id){id userId providerService}}",
        { id },
      );
      if (
        !getFavourite ||
        getFavourite.userId !== actor ||
        getFavourite.providerService !== serviceId
      )
        throw new Error("Favourite unavailable.");
      return mutateId(
        "deleteFavourite",
        "mutation RemoveSaved($input:DeleteFavouriteInput!){deleteFavourite(input:$input){id}}",
        { input: { id } },
      );
    }
    return mutateId(
      "createFavourite",
      "mutation SaveService($input:CreateFavouriteInput!){createFavourite(input:$input){id}}",
      { input: { userId: actor, providerService: serviceId } },
    );
  }
  throw new Error("Unsupported action.");
}
