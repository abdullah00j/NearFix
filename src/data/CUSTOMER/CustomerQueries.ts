import { useCallback, useEffect } from "react";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { customerKeys, providerServiceListingKeys } from "./CustomerKey";
import {
  getProviderServiceListing,
  getProviderCustomerReviews,
  getCustomerFavourites,
  listPublishedCustomerContent,
  observeProviderServiceChanges,
  observeNewCustomerSignups,
  type CustomerJoinNotice,
} from "./CustomerServices";

const liveCustomerJoinersKey = customerKeys.liveJoiners();
const providerServiceListKey = providerServiceListingKeys.lists();

export const useListProviderServices = (userId?: string) => {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: providerServiceListKey,
    queryFn: () => getProviderServiceListing(userId!),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    const subscription = observeProviderServiceChanges(() => {
      void queryClient.invalidateQueries({ queryKey: providerServiceListKey });
    });

    return () => subscription.unsubscribe();
  }, [queryClient]);

  return query;
};

export const usePublishedCustomerContent = (enabled = true) =>
  useQuery({
    queryKey: customerKeys.homepageContent(),
    queryFn: listPublishedCustomerContent,
    enabled,
  });


  // get customer favourites
export const useCustomerFavourites = (userId?: string) =>
  useQuery({
    queryKey: customerKeys.favourites(userId ?? ""),
    queryFn: () => getCustomerFavourites(userId!),
    enabled: Boolean(userId),
  });

export const useProviderCustomerReviews = (providerId?: string) =>
  useQuery({
    queryKey: providerServiceListingKeys.reviews(providerId ?? ""),
    queryFn: () => getProviderCustomerReviews(providerId!),
    enabled: Boolean(providerId),
  });

export const useLiveCustomerJoiner = (currentUserId?: string) => {
  const queryClient = useQueryClient();
  const queryKey = liveCustomerJoinersKey;

  const query = useQuery<CustomerJoinNotice | null>({
    queryKey,
    queryFn: async () => null,
    initialData: null,
    staleTime: Infinity,
  });

  useEffect(() => {
    queryClient.setQueryData(queryKey, null);
    const subscription = observeNewCustomerSignups(currentUserId, (notice) =>
      queryClient.setQueryData(queryKey, notice),
    );
    return () => subscription.unsubscribe();
  }, [currentUserId, queryClient, queryKey]);

  const clearNotice = useCallback(
    () => queryClient.setQueryData(queryKey, null),
    [queryClient, queryKey],
  );

  return {
    notice: query.data,
    clearNotice,
  };
};
