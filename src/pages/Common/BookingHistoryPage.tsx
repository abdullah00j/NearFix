import { useMemo, useState } from "react";
import { History, Search } from "lucide-react";
import CommonPageHeader from "@/components/Pages/COMMONPAGES/Shared/CommonPageHeader";
import ScreenSkeleton from "@/components/common/ScreenSkeleton";
import QueryError from "@/components/common/QueryError";
import BookingHistoryPills from "../../components/Pages/COMMONPAGES/BookingHistory/BookingHistoryPills";
import BookingHistoryNotifcationListing from "../../components/Pages/COMMONPAGES/BookingHistory/BookingHistoryNotifcationListing";
import { useCurrentUser } from "@/context/UserContext";
import { useBookings } from "@/data/BOOKING/BookingQueries";

type HistoryStatus = "COMPLETED" | "CANCELED";
type HistoryFilter = "ALL" | HistoryStatus;
const filters: { label: string; value: HistoryFilter }[] = [
  { label: "All", value: "ALL" },
  { label: "Completed", value: "COMPLETED" },
  { label: "Canceled", value: "CANCELED" },
];

export default function BookingHistoryPage() {
  const { role, currentUser } = useCurrentUser();
  const isProvider = role?.includes("PROVIDER") ?? false;
  const bookingsQuery = useBookings(
    isProvider ? "PROVIDER" : "CUSTOMER",
    currentUser?.id,
  );
  const [activeFilter, setActiveFilter] = useState<HistoryFilter>("ALL");
  const [search, setSearch] = useState("");
  const activities = (bookingsQuery.data ?? [])
    .filter(
      (booking) =>
        booking.status === "COMPLETED" || booking.status === "CANCELED",
    )
    .map((booking) => ({
      id: booking.id,
      serviceId: booking.serviceId,
      service: booking.service,
      description: booking.description,
      party: isProvider ? booking.customer : booking.provider,
      date: booking.date,
      status: booking.status as HistoryStatus,
      location: booking.location,
      price: booking.price,
      canceledReason: booking.canceledReason ?? "",
    }));
  const filteredActivities = useMemo(() => {
    const query = search.trim().toLowerCase();
    return activities.filter((activity) => {
      const matchesFilter =
        activeFilter === "ALL" || activity.status === activeFilter;
      const matchesSearch =
        !query ||
        [
          activity.service,
          activity.description,
          activity.party,
          activity.location,
        ].some((value) => value.toLowerCase().includes(query));
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, activities, search]);

  const counts: Record<HistoryFilter, number> = {
    ALL: activities.length,
    COMPLETED: activities.filter((activity) => activity.status === "COMPLETED")
      .length,
    CANCELED: activities.filter((activity) => activity.status === "CANCELED")
      .length,
  };

  return (
    <section className="mx-auto max-w-[1280px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <CommonPageHeader
        eyebrow={isProvider ? "Provider activity" : "Your activity"}
        icon={<History size={16} />}
        title="Booking history"
        description="Completed and canceled bookings with their final details."
        action={
          <span className="self-start rounded-xl border border-line bg-panel-soft px-3 py-2 text-sm text-[var(--muted)] sm:self-auto">
            {activities.length} activities
          </span>
        }
      />
      <BookingHistoryPills
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        filters={filters}
        counts={counts}
      />
      <label className="flex h-11 w-full items-center gap-2 rounded-xl border border-line bg-[var(--panel)] px-3 text-[var(--muted)] sm:max-w-sm">
        <Search size={16} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search history"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
      </label>
      {bookingsQuery.isError ? (
        <QueryError
          message={bookingsQuery.error.message}
          retry={() => void bookingsQuery.refetch()}
        />
      ) : bookingsQuery.isLoading ? (
        <ScreenSkeleton label="Loading booking history..." />
      ) : filteredActivities.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-line bg-[var(--panel)] px-5 py-12 text-center">
          <History className="mx-auto text-primary" size={24} />
          <h2 className="mt-3 font-semibold">No booking activity yet</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Completed and canceled bookings will appear here.
          </p>
        </div>
      ) : (
        <BookingHistoryNotifcationListing
          filteredActivities={filteredActivities}
        />
      )}
    </section>
  );
}
