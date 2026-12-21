import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationKeys } from "./NotificationQueries";
import { deleteNotification, updateNotification } from "./NotificationServices";

export const useUpdateNotification = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateNotification,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: notificationKeys.list(userId),
      }),
  });
};

export const useDeleteNotification = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteNotification,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: notificationKeys.list(userId),
      }),
  });
};
