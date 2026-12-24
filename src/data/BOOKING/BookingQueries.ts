import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { bookingKeys } from "./BookingKeys";
import {
  listIncomingBookingMessages,
  listBookingMessages,
  listBookings,
  observeBookingMessages,
  observeIncomingBookingMessages,
  observeBookings,
  type BookingRole,
} from "./BookingServices";

export const useBookings = (role?: BookingRole, userId?: string) => {
  const queryClient = useQueryClient();
  const queryKey = bookingKeys.list(role ?? "", userId ?? "");
  const query = useQuery({
    queryKey,
    queryFn: () => listBookings(role!, userId!),
    refetchInterval: 5000,
    refetchIntervalInBackground: false,
    enabled: Boolean(role && userId),
  });
  useEffect(() => {
    if (!role || !userId) return;
    const subscription = observeBookings(role, userId, () => {
      void queryClient.invalidateQueries({ queryKey });
    });
    return () => subscription.unsubscribe();
  }, [queryClient, queryKey, role, userId]);
  return query;
};

export const useBookingMessages = (bookingId?: string) => {
  const queryClient = useQueryClient();
  const queryKey = bookingKeys.messages(bookingId ?? "");
  const query = useQuery({
    queryKey,
    queryFn: () => listBookingMessages(bookingId!),
    refetchInterval: 5000,
    refetchIntervalInBackground: false,
    enabled: Boolean(bookingId),
  });
  useEffect(() => {
    if (!bookingId) return;
    const subscription = observeBookingMessages(bookingId, () => {
      void queryClient.invalidateQueries({ queryKey });
    });
    return () => subscription.unsubscribe();
  }, [bookingId, queryClient, queryKey]);
  return query;
};

export const useIncomingBookingMessages = (
  role?: BookingRole,
  userId?: string,
) => {
  const queryClient = useQueryClient();
  const queryKey = bookingKeys.incomingMessages(role ?? "", userId ?? "");
  const query = useQuery({
    queryKey,
    queryFn: () => listIncomingBookingMessages(role!, userId!),
    refetchInterval: 5000,
    refetchIntervalInBackground: false,
    enabled: Boolean(role && userId),
  });
  useEffect(() => {
    if (!userId) return;
    const subscription = observeIncomingBookingMessages(userId, () => {
      void queryClient.invalidateQueries({ queryKey });
    });
    return () => subscription.unsubscribe();
  }, [queryClient, queryKey, userId]);
  return query;
};
