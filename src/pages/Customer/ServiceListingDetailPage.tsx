import { useState, useRef, type FormEvent } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarClock,
  MapPin,
  Star,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "@/components/common/Loader";
import {
  useListProviderServices,
  useProviderCustomerReviews,
} from "@/data/CUSTOMER/CustomerQueries";
import { formatCurrency } from "@/lib/utilFunctions";
import ProviderProfilePageSkeleton from "../Common/Skeleton/ProviderProfilePageSkeleton";
import { useCurrentUser } from "@/context/UserContext";
import { useCreateBooking } from "@/data/BOOKING/BookingMutations";

export default function ServiceListingDetailPage() {
  const requestId = useRef(crypto.randomUUID());
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [bookingLocation, setBookingLocation] = useState("");
  const [bookingDescription, setBookingDescription] = useState("");
  const { currentUser } = useCurrentUser();
  const createBooking = useCreateBooking();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error, refetch } = useListProviderServices();
  const listing = data?.find(
    (service) =>
      service?.id === id &&
      service.isActive &&
      service.provider?.verificationStatus === "APPROVED",
  );
  const reviewsQuery = useProviderCustomerReviews(listing?.providerId);
  const reviews = reviewsQuery.data ?? [];
  const averageRating = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  if (error)
    return (
      <div role="alert" className="rounded-xl border border-line p-5">
        <p>{error.message}</p>
        <button className="underline" onClick={() => void refetch()}>
          Retry
        </button>
      </div>
    );
  if (isLoading) return <ProviderProfilePageSkeleton />;

  if (!listing || !listing.provider) {
    return (
      <section className="mx-auto max-w-[960px] space-y-4 px-4 py-10 text-[var(--text)]">
        <Link
          to="/service-providers"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft size={16} />
          Back to listings
        </Link>
        <div className="rounded-2xl border border-line bg-[var(--panel)] p-8 text-center">
          <h1 className="text-xl font-semibold">Listing not found</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            This service may no longer be available.
          </p>
        </div>
      </section>
    );
  }

  const provider = listing.provider;
  const canBook =
    provider.availabilityStatus === "ONLINE" &&
    provider.userId !== currentUser?.id;

  const submitBooking = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canBook) {
      toast.error("This service is not currently available.");
      return;
    }
    if (!currentUser?.id) {
      toast.error("Your account is still loading. Please try again.");
      return;
    }
    try {
      await createBooking.mutateAsync({
        userId: currentUser.id,
        providerUserId: provider.userId,
        providerId: listing.providerId,
        providerServiceId: listing.id,
        description: bookingDescription.trim(),
        location: bookingLocation.trim(),
        scheduledAt: new Date(`${bookingDate}T${bookingTime}`).toISOString(),
        agreedPrice: listing.price,
        photos: [],
        requestId: requestId.current,
      });
      navigate("/bookings");
    } catch {
      // MutationCache reports request failures through a toast.
    }
  };

  return (
    <section className="mx-auto max-w-[960px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <Link
        to="/service-providers"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} />
        Back to listings
      </Link>
      <article className="overflow-hidden rounded-3xl border border-line bg-[var(--panel)] shadow-sm">
        {listing.imageUrl?.[0] ? (
          <img
            src={listing.imageUrl[0]}
            alt={listing.category}
            className="h-64 w-full object-cover md:h-80"
          />
        ) : (
          <div className="h-40 bg-gradient-to-br from-teal-100 via-emerald-50 to-cyan-100 dark:from-teal-950 dark:via-emerald-950 dark:to-cyan-950" />
        )}
        <div className="space-y-5 p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                {listing.category}
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
                {provider.businessName || "NearFix provider"}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-[var(--muted)]">
                <MapPin size={15} />
                {provider.serviceArea || "Service area not provided"}
              </p>
            </div>
            <p className="text-xl font-semibold text-primary">
              {formatCurrency(listing.price)}{" "}
              <span className="text-sm font-normal text-[var(--muted)]">
                /{" "}
                {listing.pricingType?.replaceAll("_", " ").toLowerCase() ??
                  "job"}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1.5 text-emerald-700 dark:text-emerald-300">
              <BadgeCheck size={15} />
              Verified provider
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-panel-soft px-3 py-1.5">
              <Star size={15} className="fill-amber-400 text-amber-400" />
              {reviews.length
                ? `${averageRating.toFixed(1)} · ${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}`
                : "No reviews yet"}
            </span>
          </div>
          <p className="whitespace-pre-wrap text-sm leading-6 text-[var(--muted)]">
            {listing.description ||
              "Contact this provider for service details."}
          </p>
          {(provider.bio || provider.experience) && (
            <div className="border-t border-line pt-4">
              <h2 className="font-semibold">About the provider</h2>
              {provider.bio && (
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[var(--muted)]">
                  {provider.bio}
                </p>
              )}
              {provider.experience && (
                <p className="mt-2 text-sm">
                  <span className="font-medium">Experience:</span>{" "}
                  {provider.experience}
                </p>
              )}
            </div>
          )}
          <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <CalendarClock size={19} />
              </span>
              <div>
                <h2 className="font-semibold">Need this service?</h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Send the provider your preferred time and service location.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={!canBook}
              onClick={() => {
                setShowBookingForm((open) => !open);
              }}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {!canBook
                ? "Currently unavailable"
                : showBookingForm
                  ? "Close request"
                  : "Book this service"}
            </button>
          </div>
          {showBookingForm && (
            <form
              onSubmit={submitBooking}
              className="grid gap-4 rounded-2xl border border-line bg-panel-soft p-4 sm:grid-cols-2"
            >
              <label className="space-y-1.5 text-sm font-medium">
                Preferred date
                <input
                  required
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={bookingDate}
                  onChange={(event) => setBookingDate(event.target.value)}
                  className="w-full rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5 font-normal text-[var(--text)]"
                />
              </label>
              <label className="space-y-1.5 text-sm font-medium">
                Preferred time
                <input
                  required
                  type="time"
                  value={bookingTime}
                  onChange={(event) => setBookingTime(event.target.value)}
                  className="w-full rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5 font-normal text-[var(--text)]"
                />
              </label>
              <label className="space-y-1.5 text-sm font-medium sm:col-span-2">
                Service location / address
                <input
                  required
                  type="text"
                  value={bookingLocation}
                  onChange={(event) => setBookingLocation(event.target.value)}
                  placeholder="Your address or neighborhood"
                  className="w-full rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5 font-normal text-[var(--text)] placeholder:text-[var(--muted)]"
                />
              </label>
              <label className="space-y-1.5 text-sm font-medium sm:col-span-2">
                Describe the problem or service needed
                <textarea
                  required
                  value={bookingDescription}
                  onChange={(event) =>
                    setBookingDescription(event.target.value)
                  }
                  rows={3}
                  placeholder="Share details that will help the provider prepare"
                  className="w-full resize-y rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5 font-normal text-[var(--text)] placeholder:text-[var(--muted)]"
                />
              </label>
              <p className="sm:col-span-2 text-sm text-[var(--muted)]">
                Booking photos are temporarily restricted until
                participant-scoped media access is verified.
              </p>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[var(--muted)]">
                  The provider can propose changes to time, location, or fare
                  for your approval.
                </p>
                <button
                  type="submit"
                  disabled={createBooking.isPending || !canBook}
                  className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                >
                  {createBooking.isPending
                    ? "Sending request…"
                    : "Send booking request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </article>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Customer reviews</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Feedback from customers who hired this provider.
          </p>
        </div>
        {reviewsQuery.isError ? (
          <p role="alert" className="text-sm">
            Reviews unavailable.{" "}
            <button
              className="underline"
              onClick={() => void reviewsQuery.refetch()}
            >
              Retry
            </button>
          </p>
        ) : reviewsQuery.isLoading ? (
          <Loader label="Loading reviews..." />
        ) : reviews.length === 0 ? (
          <p className="rounded-xl border border-line bg-[var(--panel)] p-5 text-sm text-[var(--muted)]">
            No customer reviews yet.
          </p>
        ) : (
          <div className="space-y-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-line bg-[var(--panel)] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-medium">{review.customerName}</h3>
                    <time className="mt-1 block text-xs text-[var(--muted)]">
                      {review.createdAt
                        ? new Date(review.createdAt).toLocaleDateString()
                        : ""}
                    </time>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-panel-soft px-2.5 py-1 text-sm font-semibold">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    {review.rating.toFixed(1)}
                  </span>
                </div>
                {review.comment && (
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[var(--muted)]">
                    {review.comment}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
