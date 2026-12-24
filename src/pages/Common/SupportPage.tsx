import { useState, type FormEvent } from "react";
import { LifeBuoy, Send } from "lucide-react";
import CommonPageHeader from "@/components/Pages/COMMONPAGES/Shared/CommonPageHeader";
import ScreenSkeleton from "@/components/common/ScreenSkeleton";
import QueryError from "@/components/common/QueryError";
import { useCurrentUser } from "@/context/UserContext";
import { useSupportTickets } from "@/data/SUPPORT/SupportQueries";
import { useCreateSupportTicket } from "@/data/SUPPORT/SupportMutations";
import type { SupportRole } from "@/data/SUPPORT/SupportServices";

const statusLabel: Record<string, string> = {
  OPEN: "Open",
  IN_REVIEW: "In review",
  RESOLVED: "Resolved",
};

export default function SupportPage() {
  const { currentUser, role } = useCurrentUser();
  const supportRole: SupportRole = role?.includes("PROVIDER")
    ? "PROVIDER"
    : "CUSTOMER";
  const ticketsQuery = useSupportTickets(currentUser?.id);
  const createTicket = useCreateSupportTicket();
  const [complaint, setComplaint] = useState("");
  const [againstUserId, setAgainstUserId] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!currentUser?.id) return;
    setMessage("");
    try {
      await createTicket.mutateAsync({
        userId: currentUser.id,
        submitterRole: supportRole,
        againstUserId,
        complaint,
      });
      setComplaint("");
      setAgainstUserId("");
      setMessage("Your support request has been submitted.");
    } catch {
      // MutationCache reports submission failures through a toast.
    }
  };

  return (
    <section className="mx-auto max-w-[1000px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <CommonPageHeader
        eyebrow="We’re here to help"
        icon={<LifeBuoy size={16} />}
        title="Support"
        description="Send a request to the NearFix support team and track its status here."
      />
      <form
        onSubmit={(event) => void submit(event)}
        className="space-y-4 rounded-2xl border border-line bg-[var(--panel)] p-5 shadow-sm"
      >
        <h2 className="font-semibold">Create a support request</h2>
        <label className="block space-y-1.5 text-sm font-medium">
          Describe the issue
          <textarea
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            value={complaint}
            onChange={(event) => setComplaint(event.target.value)}
            placeholder="Tell us what happened and how we can help…"
            className="w-full resize-y rounded-xl border border-line bg-[var(--bg)] px-3 py-2.5 font-normal outline-none focus:border-primary"
          />
        </label>
        <label className="block space-y-1.5 text-sm font-medium">
          Provider or customer ID (optional)
          <input
            value={againstUserId}
            onChange={(event) => setAgainstUserId(event.target.value)}
            placeholder="If this request relates to another user"
            className="w-full rounded-xl border border-line bg-[var(--bg)] px-3 py-2.5 font-normal outline-none focus:border-primary"
          />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm text-primary">
            {message}
          </p>
          <button
            disabled={createTicket.isPending || !currentUser?.id}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            <Send size={15} />
            {createTicket.isPending ? "Submitting…" : "Submit request"}
          </button>
        </div>
      </form>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Your requests</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Check the latest status and any reply from support.
          </p>
        </div>
        {ticketsQuery.isError ? (
          <QueryError
            message={ticketsQuery.error.message}
            retry={() => void ticketsQuery.refetch()}
          />
        ) : ticketsQuery.isLoading ? (
          <ScreenSkeleton label="Loading support requests..." />
        ) : ticketsQuery.data?.length ? (
          <div className="space-y-3">
            {ticketsQuery.data.map((ticket) => (
              <article
                key={ticket.id}
                className="rounded-2xl border border-line bg-[var(--panel)] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[var(--muted)]">
                      Request #{ticket.id}
                    </p>
                    <time className="mt-1 block text-xs text-[var(--muted)]">
                      {new Date(ticket.createdAt).toLocaleString()}
                    </time>
                  </div>
                  <span className="rounded-full bg-panel-soft px-3 py-1 text-xs font-semibold">
                    {statusLabel[ticket.status ?? "OPEN"] ?? "Open"}
                  </span>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">
                  {ticket.complaint}
                </p>
                {ticket.adminResponse && (
                  <div className="mt-4 rounded-xl bg-panel-soft p-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-primary">
                      Support reply
                    </h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6">
                      {ticket.adminResponse}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-line bg-[var(--panel)] px-5 py-10 text-center text-sm text-[var(--muted)]">
            You haven’t submitted a support request yet.
          </p>
        )}
      </section>
    </section>
  );
}
