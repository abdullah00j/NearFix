import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  listNotifications,
  observeNotifications,
} from "./NotificationServices";

export const notificationKeys = {
  all: ["notifications"] as const,
  list: (userId: string) => [...notificationKeys.all, userId] as const,
};

export const useNotifications = (userId?: string) => {
  const queryClient = useQueryClient();
  const queryKey = notificationKeys.list(userId ?? "");
  const query = useQuery({
    queryKey,
    queryFn: () => listNotifications(userId!),
    refetchInterval: 5000,
    refetchIntervalInBackground: false,
    enabled: Boolean(userId),
  });
  useEffect(() => {
    if (!userId) return;
    const subscription = observeNotifications(userId, () => {
      void queryClient.invalidateQueries({ queryKey });
    });
    return () => subscription.unsubscribe();
  }, [queryClient, queryKey, userId]);
  return query;
};
