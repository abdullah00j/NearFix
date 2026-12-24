import type { Schema } from "../../../amplify/data/resource";
import { fetchAuthSession } from "aws-amplify/auth";
import { getUrl, uploadData } from "aws-amplify/storage";
import { client } from "../../lib/amplify";
import { throwModelErrors } from "../../lib/errors";
import type {
  createProviderApplicationInput,
  CreateProviderServiceInput,
  UpdateServiceInput,
} from "../../lib/type";

// PROVIDER APPLICATION

export async function createProviderApplication(
  input: createProviderApplicationInput,
) {
  const { data, errors } = await client.mutations.createMyProviderApplication(
    input,
    { authMode: "userPool" },
  );

  throwModelErrors(errors, "Unable to create provider application.");

  return data;
}

export async function getCurrentProviderApplicationStatus(userId: string) {
  const { data, errors } = await client.models.ProviderApplication.list({
    filter: { userId: { eq: userId } },
    authMode: "userPool",
    selectionSet: ["id", "applicationStatus", "updatedAt"] as const,
  });

  throwModelErrors(errors, "Unable to load your provider application status.");
  return String(
    (
      data as unknown as
        { applicationStatus: string; updatedAt: string }[] | null
    )
      ?.filter(Boolean)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0]
      ?.applicationStatus ?? "",
  );
}

// export async function updateProviderApplication(input: {
//   id: string;
//   businessName?: string;
//   serviceArea?: string;
//   experience?: string;
//   CNICNAME?: string;
//   CNICNumber?: string;
//   bio?: string;
// }) {
//   const { data, errors } = await client.mutations.updateMyProviderApplication(
//     input,
//     { authMode: "userPool" },
//   );

//   throwModelErrors(errors, "Unable to update provider application.");

//   return data;
// }

// export async function getProviderApplication() {
//   const { data, errors } = await client.queries.getMyProviderApplication(
//     {},
//     { authMode: "userPool" },
//   );

//   throwModelErrors(errors, "Unable to fetch provider application.");

//   return data;
// }

// SERVICES

import { nearFixCommand } from "@/data/BOOKING/NearFixCommand";
export async function createService(input: CreateProviderServiceInput) {
  const id = await nearFixCommand("CREATE_SERVICE", {
    providerId: input.providerId,
    category: input.category,
    price: input.price,
    pricingType: input.pricingType,
    description: input.description,
    images: input.ProductImages ?? [],
  });
  return (await client.models.ProviderService.get({ id })).data;
}

export async function updateService(input: UpdateServiceInput) {
  const { data: listing, errors } = await client.models.ProviderService.get({
    id: input.id,
  });
  throwModelErrors(errors, "Unable to load listing.");
  if (!listing) throw new Error("Listing is unavailable.");
  const id = await nearFixCommand(
    input.isActive !== undefined ? "SET_LISTING_VISIBILITY" : "UPDATE_SERVICE",
    {
      serviceId: input.id,
      expectedUpdatedAt: listing.updatedAt,
      isActive: input.isActive,
      category: input.category ?? listing.category,
      price: input.price ?? listing.price,
      pricingType: input.pricingType ?? listing.pricingType,
      description: input.description ?? listing.description ?? "",
      images: input.ProductImages ?? listing.ProductImages ?? [],
    },
  );
  return (await client.models.ProviderService.get({ id })).data;
}

export async function deleteService(id: string) {
  const { data: listing, errors } = await client.models.ProviderService.get({
    id,
  });
  throwModelErrors(errors, "Unable to load listing.");
  if (!listing) throw new Error("Listing unavailable.");
  const result = await nearFixCommand("SET_LISTING_VISIBILITY", {
    serviceId: id,
    expectedUpdatedAt: listing.updatedAt,
    isActive: false,
  });
  return (await client.models.ProviderService.get({ id: result })).data;
}
export async function getServiceList(providerId: string) {
  const rows: Schema["ProviderService"]["type"][] = [];
  let nextToken: string | null | undefined;
  do {
    const {
      data,
      errors,
      nextToken: next,
    } = await client.models.ProviderService.list({
      filter: { providerId: { eq: providerId } },
      limit: 100,
      nextToken,
    });
    throwModelErrors(errors, "Unable to fetch your services.");
    rows.push(...data.filter((service) => service !== null));
    nextToken = next;
  } while (nextToken);
  return rows.filter((service) => service.providerId === providerId);
}

export async function getCurrentProvider(userId: string) {
  const { data, errors } = await client.models.NearFixProvider.list({
    filter: { userId: { eq: userId } },
    limit: 1,
  });

  throwModelErrors(errors, "Unable to load your provider profile.");
  return data?.find((provider) => provider !== null) ?? null;
}

export type ProviderProfileInput = {
  businessName: string;
  serviceArea: string;
  bio?: string;
  experience?: string;
  availabilityStatus?: "ONLINE" | "OFFLINE" | "BUSY";
};

export async function updateMyProviderProfile(input: ProviderProfileInput) {
  const { data, errors } =
    await client.mutations.updateMyProviderProfile(input);
  throwModelErrors(errors, "Unable to update your provider profile.");
  if (!data) throw new Error("Your provider profile was not updated.");
  return data;
}

export async function getProviderWorkspace(providerId: string) {
  const [servicesResult, bookingsResult, reviewsResult] = await Promise.all([
    client.models.ProviderService.list({
      filter: { providerId: { eq: providerId } },
      limit: 200,
    }),
    client.models.Booking.list({
      filter: { providerId: { eq: providerId } },
      limit: 200,
    }),
    client.models.Reviews.list({
      filter: { revieweeId: { eq: providerId } },
      limit: 200,
    }),
  ]);

  throwModelErrors(servicesResult.errors, "Unable to load provider services.");
  throwModelErrors(bookingsResult.errors, "Unable to load provider bookings.");
  throwModelErrors(reviewsResult.errors, "Unable to load provider reviews.");

  return {
    services: (servicesResult.data ?? [])
      .filter((service) => service !== null)
      .map((service) => ({
        id: service.id,
        category: service.category ?? "",
        price: service.price ?? 0,
        isActive: service.isActive ?? false,
      })),
    bookings: (bookingsResult.data ?? [])
      .filter((booking) => booking !== null)
      .map((booking) => ({
        id: booking.id,
        providerServiceId: booking.providerServiceId ?? "",
        status: booking.status ?? null,
        agreedPrice: booking.agreedPrice ?? null,
        createdAt: booking.createdAt ?? "",
        updatedAt: booking.updatedAt ?? "",
        completedAt: booking.completedAt ?? null,
        scheduledAt: booking.scheduledAt ?? null,
      })),
    reviews: (reviewsResult.data ?? [])
      .filter((review) => review !== null)
      .map((review) => ({
        id: review.id,
        rating: review.rating ?? 0,
        comment: review.comment ?? null,
        bookingId: review.bookingId ?? "",
        reviewerId: review.reviewerId ?? "",
        createdAt: review.createdAt ?? "",
      })),
  };
}

export async function getProviderDocumentUrl(path: string) {
  const { url } = await getUrl({ path, options: { expiresIn: 60 } });
  return url.toString();
}

export async function uploadProviderDocument({
  file,
  fileType,
}: {
  file: File;
  fileType: string;
}) {
  if (!/^[a-zA-Z0-9_-]+$/.test(fileType)) {
    throw new Error(
      "Document type must contain only letters, numbers, - or _.",
    );
  }

  const { identityId } = await fetchAuthSession();
  if (!identityId) throw new Error("Sign in before uploading a document.");

  const path = `provider-applications/${identityId}/${fileType}/${crypto.randomUUID()}-${encodeURIComponent(file.name)}`;
  await uploadData({
    path,
    data: file,
    options: { contentType: file.type },
  }).result;
  return path;
}

export async function uploadProviderServiceImage(file: File) {
  const { identityId } = await fetchAuthSession();
  if (!identityId) throw new Error("Sign in before uploading service images.");

  const safeFileName = encodeURIComponent(file.name);
  const path = `provider-services/${identityId}/${crypto.randomUUID()}-${safeFileName}`;
  await uploadData({
    path,
    data: file,
    options: { contentType: file.type },
  }).result;
  return path;
}
