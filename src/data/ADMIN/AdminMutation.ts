import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminKeys } from "./AdminKeys";
import {
  createAdminCategory,
  markAdminNotificationRead,
  reviewProviderApplication,
  updateAdminCategory,
  updateAdminService,
  updateAdminUserStatus,
  updateAdminBookingStatus,
  updateAdminProviderArea,
  deleteAdminReview,
  updateAdminUserActiveRole,
} from "./AdminServices";

export const useUpdateAdminUserStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAdminUserStatus,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useUpdateAdminUserActiveRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAdminUserActiveRole,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useCreateAdminCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAdminCategory,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useUpdateAdminCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAdminCategory,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useUpdateAdminService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAdminService,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useUpdateAdminBookingStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAdminBookingStatus,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useUpdateAdminProviderArea = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAdminProviderArea,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useDeleteAdminReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAdminReview,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useMarkAdminNotificationRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markAdminNotificationRead,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() }),
  });
};

export const useReviewProviderApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: reviewProviderApplication,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() });
      void queryClient.invalidateQueries({
        queryKey: adminKeys.providerApplications(),
      });
    },
  });
};
