import { useMemo, useState } from "react";
import {
  Bell,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import ScreenSkeleton from "@/components/common/ScreenSkeleton";
import { useCurrentUser } from "@/context/UserContext";
import { useBookings } from "@/data/BOOKING/BookingQueries";
import {
  useProposeBookingChange,
  useRespondToBookingChange,
  useUpdateBookingStatus,
} from "@/data/BOOKING/BookingMutations";
import type {
  BookingRecord,
  BookingStatus,
} from "@/data/BOOKING/BookingServices";

import ReviewBookingPanel from "@/components/Pages/COMMONPAGES/Booking/ReviewBookingPanel";
import { formatCurrency } from "@/lib/utilFunctions";
const filters = [
  "ALL",
  "PENDING",
  "ACCEPTED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELED",
] as const;
type Filter = (typeof filters)[number];
const statusLabel: Record<BookingStatus, string> = {
  PENDING: "Awaiting provider",
  ACCEPTED: "Confirmed",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
  CANCELED: "Canceled",
};
const formatDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
const localDate = (value: string) => {
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
};
const localTime = (value: string) => {
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(11, 16);
};

export default function Booking() {
  const { role, currentUser } = useCurrentUser();
  const isProvider = role?.includes("PROVIDER") ?? false;
  const userId = currentUser?.id;
  const bookingsQuery = useBookings(
    isProvider ? "PROVIDER" : "CUSTOMER",
    userId,
  );
  const bookings = bookingsQuery.data ?? [];
  const pendingRequests = bookings.filter(
    (booking) => booking.status === "PENDING",
  ).length;
  const [filter, setFilter] = useState<Filter>("ALL");
  const [search, setSearch] = useState("");
  const [editingBooking, setEditingBooking] = useState<BookingRecord | null>(
    null,
  );
  const propose = useProposeBookingChange();
  const respond = useRespondToBookingChange();
  const updateStatus = useUpdateBookingStatus();

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return bookings.filter((booking) => {
      const matchesFilter = filter === "ALL" || booking.status === filter;
      const matchesSearch =
        !query ||
        [
          booking.service,
          booking.customer,
          booking.provider,
          booking.description,
          booking.location,
        ].some((value) => value.toLowerCase().includes(query));
      return matchesFilter && matchesSearch;
    });
  }, [bookings, filter, search]);

  const withAction = async (action: () => Promise<unknown>) => {
    try {
      await action();
      setEditingBooking(null);
    } catch {
      // MutationCache reports the failure through a toast.
    }
  };

  return (
    <section className="mx-auto max-w-[1180px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-primary">
            {isProvider ? "Provider workspace" : "Your services"}
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            {isProvider ? "Booking requests" : "My bookings"}
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {isProvider
              ? "Review requests, discuss details, and agree on the service."
              : "Track requests and approve any proposed changes."}
          </p>
        </div>
        {isProvider && pendingRequests > 0 ? (
          <span className="inline-flex items-center gap-2 rounded-xl bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-700">
            <Bell size={16} />
            {pendingRequests} request{pendingRequests === 1 ? "" : "s"} awaiting
            response
          </span>
        ) : (
          !isProvider && (
            <Link
              to="/service-providers"
              className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
            >
              Book a service
            </Link>
          )
        )}
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-[var(--panel)] p-3">
        <div className="flex flex-wrap gap-1">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${filter === item ? "bg-primary text-white" : "text-[var(--muted)] hover:bg-panel-soft"}`}
            >
              {item === "ALL" ? "All" : statusLabel[item]}
            </button>
          ))}
        </div>
        <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-line px-3 text-[var(--muted)] sm:max-w-[260px]">
          <Search size={16} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search bookings"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
      </div>

      {bookingsQuery.isError ? (
        <div className="rounded-xl border border-line p-6">
          <p role="alert">{bookingsQuery.error.message}</p>
          <button
            className="mt-3 underline"
            onClick={() => void bookingsQuery.refetch()}
          >
            Retry
          </button>
        </div>
      ) : bookingsQuery.isLoading ? (
        <ScreenSkeleton label="Loading bookings..." />
      ) : visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-[var(--panel)] px-5 py-14 text-center">
          <CalendarDays className="mx-auto text-primary" />
          <h2 className="mt-3 font-semibold">No bookings found</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {isProvider
              ? "New customer requests will appear here."
              : "Your service requests will appear here."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((booking) => (
            <article
              key={booking.id}
              className="space-y-4 rounded-2xl border border-line bg-[var(--panel)] p-4 shadow-sm md:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-panel-soft text-primary">
                    <CalendarDays size={19} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold">{booking.service}</h2>
                      <span className="rounded-full bg-panel-soft px-2.5 py-1 text-xs font-medium">
                        {statusLabel[booking.status]}
                      </span>
                      {booking.changeStatus === "PENDING" && (
                        <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-700">
                          Changes need approval
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {booking.description}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-primary">
                    {formatCurrency(booking.price)}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {isProvider
                      ? `Customer: ${booking.customer}`
                      : `Provider: ${booking.provider}`}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 rounded-xl bg-panel-soft p-3 text-sm sm:grid-cols-3">
                <p className="flex items-center gap-2">
                  <Clock3 size={15} className="text-primary" />
                  {formatDate(booking.date)}
                </p>
                <p className="flex items-center gap-2 sm:col-span-2">
                  <MapPin size={15} className="text-primary" />
                  {booking.location}
                </p>
              </div>
              {booking.photos.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {booking.photos.map((photo, index) => (
                    <a
                      href={photo}
                      target="_blank"
                      rel="noreferrer"
                      key={`${booking.id}-${index}`}
                    >
                      <img
                        src={photo}
                        alt={`Customer attachment ${index + 1}`}
                        className="h-20 w-24 rounded-lg object-cover"
                      />
                    </a>
                  ))}
                </div>
              )}

              {booking.changeStatus === "PENDING" && !isProvider && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                  <h3 className="font-semibold">
                    Provider proposed different terms
                  </h3>
                  {booking.proposalNote && (
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {booking.proposalNote}
                    </p>
                  )}
                  <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                    <p>
                      <strong>Date:</strong>{" "}
                      {booking.proposedDate
                        ? formatDate(booking.proposedDate)
                        : formatDate(booking.date)}
                    </p>
                    <p>
                      <strong>Location:</strong>{" "}
                      {booking.proposedLocation || booking.location}
                    </p>
                    <p>
                      <strong>Fare:</strong>{" "}
                      {formatCurrency(booking.proposedPrice ?? booking.price)}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      disabled={respond.isPending}
                      onClick={() =>
                        void withAction(() =>
                          respond.mutateAsync({
                            id: booking.id,
                            allow: true,
                            expectedUpdatedAt: booking.updatedAt,
                          }),
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
                    >
                      <Check size={15} />
                      Allow changes
                    </button>
                    <button
                      disabled={respond.isPending}
                      onClick={() =>
                        void withAction(() =>
                          respond.mutateAsync({
                            id: booking.id,
                            allow: false,
                            expectedUpdatedAt: booking.updatedAt,
                          }),
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium"
                    >
                      <X size={15} />
                      Reject
                    </button>
                  </div>
                </div>
              )}
              {booking.changeStatus === "REJECTED" && isProvider && (
                <p className="rounded-lg bg-panel-soft px-3 py-2 text-sm text-[var(--muted)]">
                  Customer rejected the proposed changes. You can discuss the
                  terms or send another proposal.
                </p>
              )}

              {editingBooking?.id === booking.id && (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    const form = new FormData(event.currentTarget);
                    const date = String(form.get("date"));
                    const time = String(form.get("time"));
                    void withAction(() =>
                      propose.mutateAsync({
                        id: booking.id,
                        expectedUpdatedAt: editingBooking.updatedAt,
                        scheduledAt: new Date(`${date}T${time}`).toISOString(),
                        location: String(form.get("location")),
                        price: Number(form.get("price")),
                        note: String(form.get("note")),
                      }),
                    );
                  }}
                  className="grid gap-3 rounded-xl border border-line p-4 sm:grid-cols-2"
                >
                  <h3 className="font-semibold sm:col-span-2">
                    Propose updated details
                  </h3>
                  <label className="space-y-1 text-xs font-medium">
                    Date
                    <input
                      name="date"
                      required
                      type="date"
                      defaultValue={localDate(booking.date)}
                      className="w-full rounded-lg border border-line bg-[var(--panel)] px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="space-y-1 text-xs font-medium">
                    Time
                    <input
                      name="time"
                      required
                      type="time"
                      defaultValue={localTime(booking.date)}
                      className="w-full rounded-lg border border-line bg-[var(--panel)] px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="space-y-1 text-xs font-medium">
                    Location
                    <input
                      name="location"
                      required
                      defaultValue={booking.location}
                      className="w-full rounded-lg border border-line bg-[var(--panel)] px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="space-y-1 text-xs font-medium">
                    Fare for this booking
                    <input
                      name="price"
                      required
                      type="number"
                      min="0"
                      step="1"
                      defaultValue={booking.price}
                      className="w-full rounded-lg border border-line bg-[var(--panel)] px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="space-y-1 text-xs font-medium sm:col-span-2">
                    Message
                    <textarea
                      name="note"
                      rows={2}
                      placeholder="Explain the proposed change"
                      className="w-full rounded-lg border border-line bg-[var(--panel)] px-3 py-2 text-sm"
                    />
                  </label>
                  <div className="flex gap-2 sm:col-span-2">
                    <button
                      disabled={propose.isPending}
                      className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
                    >
                      {propose.isPending ? "Sending…" : "Send proposal"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingBooking(null)}
                      className="rounded-lg border border-line px-4 py-2 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {!isProvider && booking.status === "COMPLETED" && userId && (
                <ReviewBookingPanel bookingId={booking.id} userId={userId} />
              )}
              {booking.arrivedAt && (
                <p className="text-sm text-[var(--muted)]">
                  Provider arrived: {formatDate(booking.arrivedAt)}
                </p>
              )}
              <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                <span className="text-xs text-[var(--muted)]">
                  Booking #{booking.id}
                </span>
                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/chat?bookingId=${encodeURIComponent(booking.id)}&otherUserId=${encodeURIComponent(isProvider ? booking.customerId : booking.providerUserId)}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-medium"
                  >
                    <MessageCircle size={15} />
                    Message
                  </Link>
                  {isProvider &&
                    ["PENDING", "ACCEPTED"].includes(booking.status) &&
                    booking.changeStatus !== "PENDING" && (
                      <>
                        <button
                          onClick={() =>
                            setEditingBooking(
                              editingBooking?.id === booking.id
                                ? null
                                : booking,
                            )
                          }
                          className="rounded-lg border border-line px-3 py-2 text-sm font-medium"
                        >
                          Propose changes
                        </button>
                        {booking.status === "PENDING" && (
                          <button
                            onClick={() =>
                              void withAction(() =>
                                updateStatus.mutateAsync({
                                  id: booking.id,
                                  expectedUpdatedAt: booking.updatedAt,
                                  status: "ACCEPTED",
                                }),
                              )
                            }
                            className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white"
                          >
                            Accept booking
                          </button>
                        )}
                        {booking.status === "PENDING" && (
                          <button
                            onClick={() =>
                              void withAction(() =>
                                updateStatus.mutateAsync({
                                  id: booking.id,
                                  expectedUpdatedAt: booking.updatedAt,
                                  status: "CANCELED",
                                }),
                              )
                            }
                            className="rounded-lg border border-line px-3 py-2 text-sm"
                          >
                            Decline
                          </button>
                        )}
                      </>
                    )}
                  {isProvider &&
                    booking.status === "ACCEPTED" &&
                    !booking.arrivedAt &&
                    booking.changeStatus !== "PENDING" && (
                      <button
                        type="button"
                        disabled={updateStatus.isPending}
                        onClick={() =>
                          void withAction(() =>
                            updateStatus.mutateAsync({
                              id: booking.id,
                              status: "ARRIVED",
                              expectedUpdatedAt: booking.updatedAt,
                            }),
                          )
                        }
                        className="rounded-lg border border-line px-3 py-2 text-sm font-medium"
                      >
                        Mark arrived
                      </button>
                    )}
                  {isProvider &&
                    booking.status === "ACCEPTED" &&
                    booking.changeStatus !== "PENDING" && (
                      <button
                        onClick={() =>
                          void withAction(() =>
                            updateStatus.mutateAsync({
                              id: booking.id,
                              expectedUpdatedAt: booking.updatedAt,
                              status: "IN_PROGRESS",
                            }),
                          )
                        }
                        className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white"
                      >
                        Start service
                      </button>
                    )}
                  {isProvider &&
                    booking.status === "IN_PROGRESS" &&
                    booking.changeStatus !== "PENDING" && (
                      <button
                        onClick={() =>
                          void withAction(() =>
                            updateStatus.mutateAsync({
                              id: booking.id,
                              expectedUpdatedAt: booking.updatedAt,
                              status: "COMPLETED",
                            }),
                          )
                        }
                        className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white"
                      >
                        Mark completed
                      </button>
                    )}
                  {!isProvider &&
                    ["PENDING", "ACCEPTED"].includes(booking.status) && (
                      <button
                        onClick={() =>
                          void withAction(() =>
                            updateStatus.mutateAsync({
                              id: booking.id,
                              expectedUpdatedAt: booking.updatedAt,
                              status: "CANCELED",
                            }),
                          )
                        }
                        className="rounded-lg border border-line px-3 py-2 text-sm"
                      >
                        Cancel booking
                      </button>
                    )}
                </div>
              </footer>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
