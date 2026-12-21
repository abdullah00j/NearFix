import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSupportTicket } from "./SupportServices";
import { supportKeys } from "./SupportQueries";

export const useCreateSupportTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSupportTicket,
    onSuccess: (_ticket, variables) =>
      queryClient.invalidateQueries({
        queryKey: supportKeys.tickets(variables.userId),
      }),
  });
};
