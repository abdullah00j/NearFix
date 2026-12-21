export const providerServiceListingKeys = {
  all: ["customer", "services"] as const,
  lists: () => [...providerServiceListingKeys.all, "list"] as const,
  reviews: (providerId: string) =>
    [...providerServiceListingKeys.all, "reviews", providerId] as const,
};

export const customerKeys = {
  all: ["customer"] as const,
  liveJoiners: () => [...customerKeys.all, "liveJoiners"] as const,
  homepageContent: () => [...customerKeys.all, "homepage-content"] as const,
  favourites: (userId: string) =>
    [...customerKeys.all, "favourites", userId] as const,
};
