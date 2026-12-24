import { useState, type FormEvent } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import ScreenSkeleton from "@/components/common/ScreenSkeleton";
import QueryError from "@/components/common/QueryError";
import { useCurrentUser } from "@/context/UserContext";
import { useBookingMessages, useBookings } from "@/data/BOOKING/BookingQueries";
import { useSendBookingMessage } from "@/data/BOOKING/BookingMutations";

export default function ChatPage() {
  const [params] = useSearchParams();
  const bookingId = params.get("bookingId") ?? "";
  const { role, currentUser } = useCurrentUser();
  const isProvider = role?.includes("PROVIDER") ?? false;
  const bookingsQuery = useBookings(
    isProvider ? "PROVIDER" : "CUSTOMER",
    currentUser?.id,
  );
  const booking = bookingsQuery.data?.find((item) => item.id === bookingId);
  const messagesQuery = useBookingMessages(booking?.id);
  const sendMessage = useSendBookingMessage(bookingId);
  const [message, setMessage] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!booking || !currentUser?.id) return;
    sendMessage.mutate(
      {
        bookingId: booking.id,
        senderId: currentUser.id,
        recipientId: isProvider ? booking.customerId : booking.providerUserId,
        message,
      },
      { onSuccess: () => setMessage("") },
    );
  };

  if (!bookingId)
    return (
      <section className="mx-auto max-w-3xl rounded-2xl border border-line bg-[var(--panel)] p-8 text-center">
        <h1 className="font-semibold">Choose a booking to message</h1>
        <Link
          to="/bookings"
          className="mt-3 inline-flex text-sm font-medium text-primary hover:underline"
        >
          Go to bookings
        </Link>
      </section>
    );
  if (bookingsQuery.isError)
    return (
      <QueryError
        message={bookingsQuery.error.message}
        retry={() => void bookingsQuery.refetch()}
      />
    );
  if (bookingsQuery.isLoading)
    return <ScreenSkeleton label="Loading conversation..." />;
  if (!booking)
    return (
      <section className="mx-auto max-w-3xl rounded-2xl border border-line bg-[var(--panel)] p-8 text-center">
        <h1 className="font-semibold">Booking conversation unavailable</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          This booking does not belong to your account or is no longer
          available.
        </p>
        <Link
          to="/bookings"
          className="mt-3 inline-flex text-sm font-medium text-primary hover:underline"
        >
          Go to bookings
        </Link>
      </section>
    );

  const otherParty = isProvider ? booking.customer : booking.provider;
  return (
    <section className="mx-auto flex h-[min(78vh,820px)] max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-[var(--panel)] text-[var(--text)] shadow-sm">
      <header className="flex items-center gap-3 border-b border-line px-4 py-4">
        <Link
          to="/bookings"
          aria-label="Back to bookings"
          className="rounded-lg p-2 hover:bg-panel-soft"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="font-semibold">{otherParty}</h1>
          <p className="text-xs text-[var(--muted)]">
            {booking.service} · Booking #{booking.id}
          </p>
        </div>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messagesQuery.isError ? (
          <QueryError
            message={messagesQuery.error.message}
            retry={() => void messagesQuery.refetch()}
          />
        ) : messagesQuery.isLoading ? (
          <ScreenSkeleton label="Loading messages..." />
        ) : messagesQuery.data?.length ? (
          messagesQuery.data.map((item) => {
            const mine = item.senderId === currentUser?.id;
            return (
              <div
                key={item.id}
                className={`flex ${mine ? "justify-end" : "justify-start"}`}
              >
                <article
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${mine ? "rounded-br-md bg-primary text-white" : "rounded-bl-md bg-panel-soft"}`}
                >
                  <p className="whitespace-pre-wrap text-sm">{item.message}</p>
                  <time
                    className={`mt-1 block text-right text-[10px] ${mine ? "text-white/70" : "text-[var(--muted)]"}`}
                  >
                    {new Date(item.createdAt).toLocaleString()}
                  </time>
                </article>
              </div>
            );
          })
        ) : (
          <div className="grid h-full place-items-center text-center">
            <div>
              <p className="font-medium">Start the conversation</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Discuss the service details before confirming the booking.
              </p>
            </div>
          </div>
        )}
      </div>
      <form
        onSubmit={(event) => void submit(event)}
        className="flex items-end gap-2 border-t border-line p-3"
      >
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={2}
          maxLength={2000}
          placeholder="Write a message…"
          className="min-h-11 flex-1 resize-none rounded-xl border border-line bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-primary"
        />
        <button
          disabled={
            !message.trim() || sendMessage.isPending || messagesQuery.isError
          }
          aria-label="Send message"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-white disabled:opacity-50"
        >
          <Send size={17} />
        </button>
      </form>
    </section>
  );
}
