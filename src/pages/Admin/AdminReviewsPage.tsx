import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Search, Star, Trash2 } from "lucide-react";
import {
  DataTable,
  Panel,
  RefreshButton,
} from "@/components/Pages/ADMIN/Shared";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import { useAdmin } from "@/context/AdminContext";
import { useDeleteAdminReview } from "@/data/ADMIN/AdminMutation";
import { client } from "@/lib/amplify";
import { throwModelErrors } from "@/lib/errors";

const queryKey = ["admin", "reviews"] as const;
async function listReviews() {
  const { data, errors } = await client.models.Reviews.list({ limit: 500 });
  throwModelErrors(errors, "Unable to load customer reviews.");
  return (data ?? [])
    .filter((review) => review !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export default function AdminReviewsPage() {
  const queryClient = useQueryClient();
  const { data: adminData, refresh } = useAdmin();
  const reviewsQuery = useQuery({ queryKey, queryFn: listReviews });
  const deleteReview = useDeleteAdminReview();
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("");
  const users = new Map(
    (adminData?.users ?? []).map((user) => [user.id, user]),
  );
  const providers = new Map(
    (adminData?.providers ?? []).map((provider) => [provider.id, provider]),
  );
  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (reviewsQuery.data ?? []).filter((review) => {
      const matchesRating = !rating || review.rating === Number(rating);
      const matchesSearch = [
        review.comment ?? "",
        review.reviewerId,
        review.revieweeId,
        review.bookingId,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
      return matchesRating && matchesSearch;
    });
  }, [rating, reviewsQuery.data, search]);
  const onDelete = async (id: string) => {
    if (!window.confirm("Remove this review? This action cannot be undone."))
      return;
    try {
      await deleteReview.mutateAsync(id);
      await queryClient.invalidateQueries({ queryKey });
    } catch {
      // MutationCache reports the failure through a toast.
    }
  };

  return (
    <section className="mx-auto max-w-[1280px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <AdminPageHeader
        title="Reviews & ratings"
        description="Review customer feedback and remove content that violates marketplace rules."
        action={
          <RefreshButton
            onClick={() => {
              void refresh();
              void reviewsQuery.refetch();
            }}
            loading={reviewsQuery.isFetching}
          />
        }
      />
      <Panel
        title={`Reviews (${rows.length})`}
        action={
          <div className="flex gap-2">
            <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2">
              <Search size={15} className="text-[var(--muted)]" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search reviews"
                className="w-36 bg-transparent text-sm outline-none"
              />
            </label>
            <select
              value={rating}
              onChange={(event) => setRating(event.target.value)}
              aria-label="Filter by rating"
              className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm"
            >
              <option value="">All ratings</option>
              {[5, 4, 3, 2, 1].map((value) => (
                <option value={value} key={value}>
                  {value} stars
                </option>
              ))}
            </select>
          </div>
        }
      >
        <DataTable
          headers={[
            "Review",
            "Reviewer",
            "Provider",
            "Booking",
            "Created",
            "Moderation",
          ]}
          isEmpty={!rows.length}
          emptyMessage="No reviews match these filters."
        >
          {rows.map((review) => (
            <tr key={review.id}>
              <td className="max-w-80 px-4 py-3">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star size={14} fill="currentColor" />
                  {review.rating}
                </div>
                <p className="mt-1 whitespace-pre-wrap text-sm">
                  {review.comment || "No written comment"}
                </p>
              </td>
              <td className="px-4 py-3">
                {users.get(review.reviewerId)?.name ?? review.reviewerId}
              </td>
              <td className="px-4 py-3">
                {providers.get(review.revieweeId)?.businessName ??
                  review.revieweeId}
              </td>
              <td className="px-4 py-3 text-xs text-[var(--muted)]">
                {review.bookingId}
              </td>
              <td className="px-4 py-3 text-xs text-[var(--muted)]">
                {new Intl.DateTimeFormat(undefined, {
                  dateStyle: "medium",
                }).format(new Date(review.createdAt))}
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  disabled={deleteReview.isPending}
                  onClick={() => void onDelete(review.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-500/5 disabled:opacity-50"
                >
                  <Trash2 size={14} /> Remove
                </button>
              </td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </section>
  );
}
