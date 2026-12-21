import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  DataTable,
  Panel,
  RefreshButton,
  StatusBadge,
} from "@/components/Pages/ADMIN/Shared";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import AdminOverviewSkeleton from "./AdminSkeleton/AdminOverviewSkeleton";
import { useAdmin } from "@/context/AdminContext";
import { useUpdateAdminBookingStatus } from "@/data/ADMIN/AdminMutation";

type Props = { mode: "bookings" | "dispatch" };
type BookingStatus =
  "PENDING" | "ACCEPTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELED";
const statuses: BookingStatus[] = [
  "PENDING",
  "ACCEPTED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELED",
];
const formatDate = (value?: string | null) =>
  value
    ? new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(value))
    : "Not scheduled";

export default function AdminBookingsPage({ mode }: Props) {
  const { data, loading, refresh } = useAdmin();
  const updateStatus = useUpdateAdminBookingStatus();
  const [search, setSearch] = useState("");
  const isDispatch = mode === "dispatch";
  useEffect(() => {
    if (!isDispatch) return;
    const interval = window.setInterval(() => void refresh(), 30_000);
    return () => window.clearInterval(interval);
  }, [isDispatch, refresh]);
  const serviceById = useMemo(
    () => new Map((data?.services ?? []).map((item) => [item.id, item])),
    [data?.services],
  );
  const userById = useMemo(
    () => new Map((data?.users ?? []).map((item) => [item.id, item])),
    [data?.users],
  );
  const providerById = useMemo(
    () => new Map((data?.providers ?? []).map((item) => [item.id, item])),
    [data?.providers],
  );
  const bookings = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...(data?.bookings ?? [])]
      .filter((item) =>
        isDispatch
          ? ["PENDING", "ACCEPTED", "IN_PROGRESS"].includes(item.status ?? "")
          : true,
      )
      .filter((item) => {
        const service = serviceById.get(item.providerServiceId);
        const customer = userById.get(item.userId);
        const provider = providerById.get(item.providerId);
        return [
          item.id,
          item.location,
          item.status ?? "PENDING",
          service?.category ?? "",
          customer?.name ?? item.userId,
          provider?.businessName ?? item.providerId,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);
      })
      .sort((a, b) =>
        (b.scheduledAt ?? b.createdAt).localeCompare(
          a.scheduledAt ?? a.createdAt,
        ),
      );
  }, [data?.bookings, isDispatch, providerById, search, serviceById, userById]);

  const onStatusChange = async (id: string, status: BookingStatus) => {
    try {
      await updateStatus.mutateAsync({ id, status });
    } catch {
      // MutationCache reports the failure through a toast.
    }
  };

  return (
    <section className="mx-auto max-w-[1280px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <AdminPageHeader
        title={isDispatch ? "Live dispatch" : "Bookings"}
        description={
          isDispatch
            ? "Monitor active and upcoming service requests by status, provider, schedule, and location."
            : "Search booking records and correct a booking status when required."
        }
        action={
          <RefreshButton onClick={() => void refresh()} loading={loading} />
        }
      />
      {loading && !data ? (
        <AdminOverviewSkeleton cards={3} showChart={false} />
      ) : (
        <Panel
          title={`${isDispatch ? "Active dispatch" : "Booking records"} (${bookings.length})`}
          action={
            <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2">
              <Search size={15} className="text-[var(--muted)]" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search ID, person, service or area"
                className="w-48 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
              />
            </label>
          }
        >
          <DataTable
            headers={[
              "Booking / service",
              "Customer",
              "Provider",
              "Schedule & location",
              "Fare",
              "Status",
              "Update",
            ]}
            isEmpty={bookings.length === 0}
            emptyMessage={
              isDispatch
                ? "No active bookings need dispatch attention."
                : "No bookings match your search."
            }
          >
            {bookings.map((booking) => {
              const currentStatus = (booking.status ??
                "PENDING") as BookingStatus;
              return (
                <tr key={booking.id}>
                  <td className="max-w-56 px-4 py-3">
                    <p className="font-medium">
                      {serviceById.get(booking.providerServiceId)?.category ??
                        "Service request"}
                    </p>
                    <p className="mt-1 truncate text-xs text-[var(--muted)]">
                      {booking.id}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    {userById.get(booking.userId)?.name ?? booking.userId}
                  </td>
                  <td className="px-4 py-3">
                    {providerById.get(booking.providerId)?.businessName ??
                      booking.providerId}
                  </td>
                  <td className="max-w-60 px-4 py-3 text-xs text-[var(--muted)]">
                    <p>{formatDate(booking.scheduledAt)}</p>
                    <p className="mt-1">{booking.location}</p>
                  </td>
                  <td className="px-4 py-3">
                    {new Intl.NumberFormat(undefined, {
                      style: "currency",
                      currency: "PKR",
                      maximumFractionDigits: 0,
                    }).format(booking.agreedPrice)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={currentStatus} />
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={currentStatus}
                      disabled={updateStatus.isPending}
                      onChange={(event) =>
                        void onStatusChange(
                          booking.id,
                          event.target.value as BookingStatus,
                        )
                      }
                      aria-label={`Update booking ${booking.id}`}
                      className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 text-xs"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status.replaceAll("_", " ")}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </DataTable>
        </Panel>
      )}
    </section>
  );
}
