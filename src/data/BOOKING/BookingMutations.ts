import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createBooking,
  proposeBookingChange,
  respondToBookingChange,
  sendBookingMessage,
  updateBookingStatus,
  uploadBookingPhoto,
} from "./BookingServices";
import { bookingKeys } from "./BookingKeys";

function useInvalidateBookings() {
  const queryClient = useQueryClient();
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: bookingKeys.all });
  return { queryClient, invalidate };
}

export const useCreateBooking = () => {
  const { invalidate } = useInvalidateBookings();
  return useMutation({ mutationFn: createBooking, onSuccess: invalidate });
};

export const useUploadBookingPhoto = () =>
  useMutation({ mutationFn: uploadBookingPhoto });

export const useProposeBookingChange = () => {
  const { invalidate } = useInvalidateBookings();
  return useMutation({
    mutationFn: proposeBookingChange,
    onSuccess: invalidate,
  });
};

export const useRespondToBookingChange = () => {
  const { invalidate } = useInvalidateBookings();
  return useMutation({
    mutationFn: respondToBookingChange,
    onSuccess: invalidate,
  });
};

export const useUpdateBookingStatus = () => {
  const { invalidate } = useInvalidateBookings();
  return useMutation({
    mutationFn: updateBookingStatus,
    onSuccess: invalidate,
  });
};

export const useSendBookingMessage = (bookingId: string) => {
  const { queryClient, invalidate } = useInvalidateBookings();
  return useMutation({
    mutationFn: sendBookingMessage,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: bookingKeys.messages(bookingId),
      });
      await invalidate();
    },
  });
};
