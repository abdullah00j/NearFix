import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { listSupportTickets, observeSupportTickets } from "./SupportServices";

export const supportKeys = {
  all: ["support"] as const,
  tickets: (userId: string) => [...supportKeys.all, "tickets", userId] as const,
};

export const useSupportTickets = (userId?: string) => {
  const queryClient = useQueryClient();
  const queryKey = supportKeys.tickets(userId ?? "");
  const query = useQuery({
    queryKey,
    queryFn: () => listSupportTickets(userId!),
    refetchInterval: 5000,
    refetchIntervalInBackground: false,
    enabled: Boolean(userId),
  });
  useEffect(() => {
    if (!userId) return;
    const subscription = observeSupportTickets(userId, () => {
      void queryClient.invalidateQueries({ queryKey });
    });
    return () => subscription.unsubscribe();
  }, [queryClient, queryKey, userId]);
  return query;
};
