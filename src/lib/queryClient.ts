import {
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";

function showRequestError(error: unknown) {
  toast.error(
    error instanceof Error && error.message
      ? error.message
      : "Something went wrong. Please try again.",
  );
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: showRequestError,
  }),
  mutationCache: new MutationCache({
    onError: showRequestError,
  }),
  defaultOptions: {
    queries: {
      staleTime: 60_000, // data is fresh for 1 min
      retry: 1,
      refetchOnWindowFocus: true, // default, shown for clarity
    },
  },
});
