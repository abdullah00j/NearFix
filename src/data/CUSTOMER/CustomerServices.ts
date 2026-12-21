import { getUrl } from "aws-amplify/storage";
import { client } from "../../lib/amplify";
import { throwModelErrors } from "../../lib/errors";

export type CustomerJoinNotice = {
  id: string;
  name: string;
  email: string;
};

export type PublicProviderService = {
  id: string;
  description: string | null;
  price: number;
  category: string;
  pricingType: "PER_TASK" | "PER_HOUR" | "PER_PRODUCT" | "PER_DAY" | null;
  isActive: boolean | null;
  providerId: string;
  imageUrl: string[] | null;

  provider: {
    id: string;
    userId: string;
    businessName: string | null;
    bio: string | null;
    experience: string | null;
    serviceArea: string | null;
    verificationStatus:
      | "PENDING"
      | "APPROVED"
      | "REJECTED"
      | "CHANGE_REQUESTED";
    availabilityStatus: "ONLINE" | "OFFLINE" | "BUSY";
  } | null;

  averageRating: number;
  reviewCount: number;
};

export type CustomerFavourite = {
  id: string;
  description: string;
  price: number;
  category: string;
  pricingType: "PER_TASK" | "PER_HOUR" | "PER_PRODUCT" | "PER_DAY" | null;
  isActive: boolean;
  providerId: string;
  imageUrl: string | null;
  Favourite: boolean;
  provider: NonNullable<PublicProviderService["provider"]> | null;
};

export async function listPublishedCustomerContent() {
  const { data, errors } = await client.models.PublishedContent.list({
    limit: 200,
    authMode: "userPool",
  });
  throwModelErrors(errors, "Unable to load homepage content.");
  return (data ?? [])
    .filter((item) => item !== null)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getCustomerContentBannerUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  const { url } = await getUrl({ path, options: { expiresIn: 60 * 60 } });
  return url.toString();
}

export async function getCustomerFavourites(userId: string) {
  const { data, errors } = await client.models.Favourite.list({
    filter: { userId: { eq: userId } },
  });
  throwModelErrors(errors, "Unable to load your favourites.");

  const saved = (data ?? []).filter((item) => item !== null);

  const serviceIds = [
    ...new Set(
      saved
        .map((item) => item.providerService)
        .filter((id): id is string => Boolean(id)),
    ),
  ];

  if (serviceIds.length === 0) {
    return [];
  }

  const { data: providerServices, errors: serviceErrors } =
    await client.models.ProviderService.list({
      filter: {
        or: serviceIds.map((id) => ({
          id: { eq: id },
        })),
      },
      selectionSet: [
        "id",
        "description",
        "price",
        "category",
        "pricingType",
        "isActive",
        "providerId",
        "ProductImages",
        "provider.id",
        "provider.businessName",
        "provider.bio",
        "provider.experience",
        "provider.serviceArea",
        "provider.verificationStatus",
        "provider.availabilityStatus",
        "provider.userId",
      ] as const,
    });

  throwModelErrors(serviceErrors, "Unable to load favourite services.");

  return Promise.all(
    (providerServices ?? [])
      .filter((service) => service !== null)
      .map(async (service): Promise<CustomerFavourite> => {
        const imagePath = service.ProductImages?.find(
          (image): image is string => Boolean(image),
        );
        const imageUrl = imagePath
          ? /^https?:\/\//i.test(imagePath)
            ? imagePath
            : (
                await getUrl({
                  path: imagePath,
                  options: { expiresIn: 60 * 60 },
                })
              ).url.toString()
          : null;

        return {
          id: service.id,
          description: service.description || "",
          price: service.price ?? 0,
          category: service.category || "",
          pricingType: service.pricingType || null,
          isActive: service.isActive ?? false,
          providerId: service.providerId || "",
          imageUrl,
          Favourite: true,
          provider: service.provider || null,
        };
      }),
  );
}

export async function toggleCustomerFavourite(input: {
  userId: string;
  providerService: string;
}) {
  const { data: matches, errors: listErrors } =
    await client.models.Favourite.list({
      filter: {
        userId: { eq: input.userId },
        providerService: { eq: input.providerService },
      },
      limit: 10,
    });

  throwModelErrors(listErrors, "Unable to update favourites.");

  const existing = matches?.find((item) => item !== null);

  if (existing) {
    const result = await client.models.Favourite.delete({ id: existing.id });
    throwModelErrors(result.errors, "Unable to remove favourite.");
    return false;
  }

  const result = await client.models.Favourite.create({
    userId: input.userId,
    providerService: input.providerService,
  });

  throwModelErrors(result.errors, "Unable to save favourite.");
  return true;
}

// Get a list of provider services along with their associated provider information and ratings.
export async function getProviderServiceListing(
  userId: string,
): Promise<PublicProviderService[]> {
  const [serviceResult] = await Promise.all([
    client.models.ProviderService.list({
      limit: 200,
      selectionSet: [
        "id",
        "description",
        "price",
        "category",
        "pricingType",
        "isActive",
        "providerId",
        "ProductImages",
        "id",
        "provider.id",
        "provider.businessName",
        "provider.bio",
        "provider.experience",
        "provider.serviceArea",
        "provider.verificationStatus",
        "provider.availabilityStatus",
        "provider.userId",
      ] as const,
    }),
  ]);
  
  console.log("getProviderServiceListing serviceResult", serviceResult);

  throwModelErrors(serviceResult.errors, "Unable to fetch services.");


  // const ratingsByProvider = new Map<string, { total: number; count: number }>();
  // for (const review of reviewsResult.data ?? []) {
  //   if (!review || review.type !== "CUSTOMER_TO_PROVIDER") continue;
  //   const summary = ratingsByProvider.get(review.revieweeId) ?? { total: 0, count: 0 };
  //   summary.total += review.rating ?? 0;
  //   summary.count += 1;
  //   ratingsByProvider.set(review.revieweeId, summary);
  // }

  return Promise.all(
    (serviceResult.data ?? [])
      .filter((service) => service !== null)
      .map(async (service) => {
        const imagePath =
          service.ProductImages?.filter((image): image is string =>
            Boolean(image),
          ) ?? [];

        const imageUrl: string[] = [];

        for (const path of imagePath) {
          if (/^https?:\/\//i.test(path)) {
            imageUrl.push(path);
          } else {
            try {
              const { url } = await getUrl({
                path,
                options: { expiresIn: 60 * 60 },
              });

              imageUrl.push(url.toString());
            } catch {
              // Keep the placeholder if the image is unavailable.
            }
          }
        }

        return {
          id: service.id,
          description: service.description ?? "",
          price: service.price,
          category: service.category,
          pricingType: service.pricingType,
          isActive: service.isActive,
          providerId: service.providerId,
          imageUrl,
          provider: service.provider,
          businessName: service.provider?.businessName ?? "NearFix provider",
          bio: service.provider?.bio ?? "",
          experience: service.provider?.experience ?? "",
          serviceArea: service.provider?.serviceArea ?? "Location unavailable",
          verificationStatus: service.provider?.verificationStatus,
          availabilityStatus: service.provider?.availabilityStatus,
          userId: service.provider?.userId,
          averageRating: 0,
          reviewCount: 0,
        };
      }),
  );
}

// Get customer reviews for a specific provider
export async function getProviderCustomerReviews(providerId: string) {
  const [reviewsResult, customersResult] = await Promise.all([
    client.models.Reviews.list({
      filter: { revieweeId: { eq: providerId } },
      limit: 200,
      selectionSet: [
        "id",
        "rating",
        "comment",
        "createdAt",
        "reviewerId",
      ] as const,
    }),
    client.models.NearFixUser.list({
      limit: 200,
      selectionSet: ["id", "name"] as const,
    }),
  ]);
  throwModelErrors(reviewsResult.errors, "Unable to load customer reviews.");
  throwModelErrors(customersResult.errors, "Unable to load review authors.");

  const namesById = new Map(
    (customersResult.data ?? [])
      .filter((user) => user !== null)
      .map((user) => [user.id, user.name]),
  );
  return (reviewsResult.data ?? [])
    .filter((review) => review !== null)
    .map((review) => ({
      id: review.id,
      rating: review.rating ?? 0,
      comment: review.comment ?? "",
      createdAt: review.createdAt ?? "",
      customerName: namesById.get(review.reviewerId) || "NearFix customer",
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function observeProviderServiceChanges(onChange: () => void) {
  let hasInitialSnapshot = false;

  return client.models.ProviderService.observeQuery({
    authMode: "userPool",
  }).subscribe({
    next: ({ isSynced }) => {
      if (!isSynced) return;

      if (!hasInitialSnapshot) {
        hasInitialSnapshot = true;
        return;
      }

      onChange();
    },
  });
}

export function observeNewCustomerSignups(
  currentUserId: string | undefined,
  onJoin: (customer: CustomerJoinNotice) => void,
) {
  const knownIds = new Set<string>();
  let hasInitialSnapshot = false;

  return client.models.NearFixUser.observeQuery({
    authMode: "userPool",
  }).subscribe({
    next: ({ items, isSynced }) => {
      if (!hasInitialSnapshot) {
        if (isSynced) {
          items.forEach((user) => knownIds.add(user.id));
          hasInitialSnapshot = true;
        }
        return;
      }

      const newCustomer = items.find(
        (user) =>
          !knownIds.has(user.id) &&
          user.id !== currentUserId &&
          user.activeRole !== "PROVIDER",
      );
      items.forEach((user) => knownIds.add(user.id));

      if (newCustomer) {
        onJoin({
          id: newCustomer.id,
          name: newCustomer.name,
          email: newCustomer.email,
        });
      }
    },
  });
}
