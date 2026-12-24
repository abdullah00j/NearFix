import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { client } from "@/lib/amplify";
import { throwModelErrors } from "@/lib/errors";
import { nearFixCommand } from "@/data/BOOKING/NearFixCommand";
export default function ReviewBookingPanel({
  bookingId,
  userId,
}: {
  bookingId: string;
  userId: string;
}) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const queryClient = useQueryClient();
  const queryKey = ["my-booking-review", userId, bookingId];
  const query = useQuery({
    queryKey,
    queryFn: async () => {
      const { data, errors } = await client.models.Reviews.list({
        filter: { bookingId: { eq: bookingId }, reviewerId: { eq: userId } },
        selectionSet: [
          "id",
          "rating",
          "comment",
          "bookingId",
          "reviewerId",
        ] as const,
      });
      throwModelErrors(errors, "Unable to load your review.");
      return (
        data?.find(
          (x) => x?.bookingId === bookingId && x.reviewerId === userId,
        ) ?? null
      );
    },
  });
  const submit = useMutation({
    mutationFn: () => nearFixCommand("REVIEW", { bookingId, rating, comment }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey });
      await queryClient.invalidateQueries({ queryKey: ["provider-services"] });
    },
  });
  return (
    <div className="space-y-3 rounded-xl border border-line bg-panel-soft p-4">
      <h3 className="font-semibold">Your service review</h3>
      {query.isLoading ? (
        <p className="text-sm text-[var(--muted)]">Checking review…</p>
      ) : query.isError ? (
        <>
          <p role="alert" className="text-sm text-red-600">
            {query.error.message}
          </p>
          <button onClick={() => void query.refetch()} className="underline">
            Retry
          </button>
        </>
      ) : query.data ? (
        <div>
          <p className="font-medium">{query.data.rating}/5 stars</p>
          <p className="text-sm text-[var(--muted)]">
            {query.data.comment || "No written comment"}
          </p>
        </div>
      ) : (
        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (rating) submit.mutate();
          }}
        >
          <div className="flex gap-2" role="group" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                aria-label={`${n} stars`}
                aria-pressed={rating === n}
                onClick={() => setRating(n)}
                className="rounded-lg border border-line p-2"
              >
                <Star
                  className={
                    n <= rating
                      ? "fill-amber-400 text-amber-500"
                      : "text-[var(--muted)]"
                  }
                  size={20}
                />
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            maxLength={2000}
            rows={3}
            placeholder="Tell us about the service"
            className="w-full rounded-lg border border-line bg-[var(--panel)] p-3 text-sm"
          />
          {submit.error && (
            <p role="alert" className="text-sm text-red-600">
              {submit.error.message}
            </p>
          )}
          <button
            disabled={!rating || submit.isPending}
            className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {submit.isPending ? "Submitting…" : "Submit review"}
          </button>
        </form>
      )}
    </div>
  );
}
