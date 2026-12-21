import { useMemo, useState } from "react";
import { BellRing, CalendarClock, MapPin, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import Loader from "@/components/common/Loader";
import { useCurrentUser } from "@/context/UserContext";
import { useBookings } from "@/data/BOOKING/BookingQueries";
import type { BookingStatus } from "@/data/BOOKING/BookingServices";

const statusTone: Record<BookingStatus, string> = {
  PENDING: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  ACCEPTED: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  IN_PROGRESS: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  COMPLETED: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  CANCELED: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

export default function ProviderLiveFeed() {
  const { currentUser } = useCurrentUser();
  const query = useBookings("PROVIDER", currentUser?.id);
  const [showAll, setShowAll] = useState(false);
  const items = useMemo(
    () =>
      [...(query.data ?? [])].sort((a, b) =>
        b.updatedAt.localeCompare(a.updatedAt),
      ),
    [query.data],
  );
  const visible = showAll ? items : items.slice(0, 30);

  return (
    <section className="mx-auto max-w-[1100px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-primary">Provider workspace</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Live feed
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Booking requests and status changes for your services.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Live updates
          </span>
          <button
            type="button"
            onClick={() => void query.refetch()}
            disabled={query.isFetching}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2 text-sm font-medium hover:border-primary disabled:opacity-60"
          >
            <RefreshCw
              size={15}
              className={query.isFetching ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </header>

      {query.isLoading ? (
        <Loader label="Loading activity..." />
      ) : visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--panel)] px-5 py-14 text-center">
          <BellRing className="mx-auto text-primary" size={24} />
          <h2 className="mt-3 font-semibold">Nothing in your feed yet</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            New customer requests and booking updates will appear here.
          </p>
          <Link
            to="/provider/service-management"
            className="mt-4 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white"
          >
            Review your services
          </Link>
        </div>
      ) : (
        <div className="relative space-y-3 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-[var(--line)]">
          {visible.map((booking) => (
            <article
              key={booking.id}
              className="relative rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4 pl-12 shadow-sm md:p-5 md:pl-14"
            >
              <span className="absolute left-3 top-5 grid h-4 w-4 place-items-center rounded-full border-2 border-primary bg-[var(--panel)]" />
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold">{booking.service} request</h2>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusTone[booking.status]}`}
                    >
                      {booking.status.replaceAll("_", " ")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {booking.status === "PENDING"
                      ? "New request from"
                      : "Updated booking for"}{" "}
                    <span className="font-medium text-[var(--text)]">
                      {booking.customer}
                    </span>
                  </p>
                </div>
                <time className="shrink-0 text-xs text-[var(--muted)]">
                  {formatDate(booking.updatedAt)}
                </time>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[var(--muted)]">
                {booking.description ||
                  "No additional service details were provided."}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock size={14} /> Requested{" "}
                  {formatDate(booking.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} /> {booking.location}
                </span>
                <span>
                  Fare:{" "}
                  {new Intl.NumberFormat(undefined, {
                    style: "currency",
                    currency: "PKR",
                    maximumFractionDigits: 0,
                  }).format(booking.price)}
                </span>
              </div>
              <div className="mt-4 flex justify-end border-t border-[var(--line)] pt-3">
                <Link
                  to="/bookings"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Open booking requests
                </Link>
              </div>
            </article>
          ))}
          {items.length > 30 && (
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="relative ml-12 rounded-lg px-3 py-2 text-sm font-semibold text-primary hover:underline"
            >
              {showAll
                ? "Show recent activity"
                : `Show all ${items.length} activities`}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
