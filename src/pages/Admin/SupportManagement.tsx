import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Panel, RefreshButton, StatusBadge } from "@/components/Pages/ADMIN/Shared";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import { useCurrentUser } from "@/context/UserContext";
import {
  listAdminSupportTickets,
  updateAdminSupportTicket,
} from "@/data/SUPPORT/SupportServices";
import Loader from "@/components/common/Loader";

const supportKey = ["admin", "supportTickets"] as const;
type TicketStatus = "OPEN" | "IN_REVIEW" | "RESOLVED";
const formatDate = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

export default function SupportManagement({
  disputesOnly = false,
}: {
  disputesOnly?: boolean;
}) {
  const queryClient = useQueryClient();
  const { currentUser } = useCurrentUser();
  const ticketsQuery = useQuery({
    queryKey: supportKey,
    queryFn: listAdminSupportTickets,
  });
  const updateTicket = useMutation({
    mutationFn: updateAdminSupportTicket,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: supportKey }),
  });
  const [search, setSearch] = useState("");
  const [drafts, setDrafts] = useState<
    Record<string, { status: TicketStatus; response: string }>
  >({});
  const tickets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (ticketsQuery.data ?? []).filter((ticket) => {
      const isDispute = Boolean(ticket.againstUserId);
      if (disputesOnly && !isDispute) return false;
      return [
        ticket.id,
        ticket.userId,
        ticket.againstUserId ?? "",
        ticket.complaint,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [disputesOnly, search, ticketsQuery.data]);

  const setDraft = (
    id: string,
    ticket: { status?: string | null; adminResponse?: string | null },
    patch: Partial<{ status: TicketStatus; response: string }>,
  ) => {
    setDrafts((current) => ({
      ...current,
      [id]: {
        status: (current[id]?.status ??
          ticket.status ??
          "OPEN") as TicketStatus,
        response: current[id]?.response ?? ticket.adminResponse ?? "",
        ...patch,
      },
    }));
  };

  return (
    <section className="mx-auto max-w-[1180px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <AdminPageHeader
        title={disputesOnly ? "Disputes & refunds" : "Support tickets"}
        description={
          disputesOnly
            ? "Review tickets submitted about another user and record the resolution."
            : "Review customer and provider support requests, respond, and track resolution."
        }
        action={
          <RefreshButton
            onClick={() => void ticketsQuery.refetch()}
            loading={ticketsQuery.isFetching}
          />
        }
      />
      <Panel
        title={`${disputesOnly ? "Disputes" : "Requests"} (${tickets.length})`}
        action={
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2">
            <Search size={15} className="text-[var(--muted)]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tickets"
              className="w-36 bg-transparent text-sm outline-none"
            />
          </label>
        }
      >
        {ticketsQuery.isLoading ? (
          <Loader label="Loading requests..." />
        ) : tickets.length === 0 ? (
          <p className="p-8 text-center text-sm text-[var(--muted)]">
            No matching requests.
          </p>
        ) : (
          <div className="divide-y divide-[var(--line)]">
            {tickets.map((ticket) => {
              const draft = drafts[ticket.id];
              const status =
                draft?.status ?? (ticket.status as TicketStatus) ?? "OPEN";
              const response = draft?.response ?? ticket.adminResponse ?? "";
              return (
                <article key={ticket.id} className="space-y-4 p-4 md:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-semibold">
                          {ticket.submitterRole} request
                        </h2>
                        <StatusBadge status={status} />
                        {ticket.againstUserId && (
                          <span className="rounded-full bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-700">
                            Dispute
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        Ticket {ticket.id} · submitted{" "}
                        {formatDate(ticket.createdAt)}
                      </p>
                    </div>
                    {ticket.againstUserId && (
                      <p className="text-xs text-[var(--muted)]">
                        Reported user: {ticket.againstUserId}
                      </p>
                    )}
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-6">
                    {ticket.complaint}
                  </p>
                  <div className="grid gap-3 md:grid-cols-[180px_1fr]">
                    <label className="space-y-1 text-xs font-medium text-[var(--muted)]">
                      Status
                      <select
                        value={status}
                        onChange={(event) =>
                          setDraft(ticket.id, ticket, {
                            status: event.target.value as TicketStatus,
                          })
                        }
                        className="w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)]"
                      >
                        <option value="OPEN">Open</option>
                        <option value="IN_REVIEW">In review</option>
                        <option value="RESOLVED">Resolved</option>
                      </select>
                    </label>
                    <label className="space-y-1 text-xs font-medium text-[var(--muted)]">
                      Reply
                      <textarea
                        rows={2}
                        value={response}
                        onChange={(event) =>
                          setDraft(ticket.id, ticket, {
                            response: event.target.value,
                          })
                        }
                        placeholder="Reply to the customer or provider"
                        className="w-full resize-y rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm font-normal text-[var(--text)]"
                      />
                    </label>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={updateTicket.isPending}
                      onClick={() =>
                        void updateTicket
                          .mutateAsync({
                            id: ticket.id,
                            status,
                            adminResponse: response,
                            resolvedBy:
                              currentUser?.name ?? currentUser?.id ?? "Admin",
                          })
                          .catch(() => undefined)
                      }
                      className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white disabled:opacity-60"
                    >
                      {updateTicket.isPending ? "Saving…" : "Save response"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Panel>
    </section>
  );
}
