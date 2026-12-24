import { client } from "@/lib/amplify";
import { throwModelErrors } from "@/lib/errors";
import { recordAdminAuditLog } from "@/data/ADMIN/AuditLogServices";

import { nearFixCommand } from "@/data/BOOKING/NearFixCommand";
export type SupportRole = "CUSTOMER" | "PROVIDER";

export async function listSupportTickets(userId: string) {
  const { data, errors } = await client.models.Support.list({
    filter: { userId: { eq: userId } },
    limit: 200,
  });
  throwModelErrors(errors, "Unable to load support requests.");
  return (data ?? [])
    .filter((ticket) => ticket !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function observeSupportTickets(userId: string, onChange: () => void) {
  let hasInitialSync = false;
  return client.models.Support.observeQuery({
    filter: { userId: { eq: userId } },
  }).subscribe({
    next: ({ isSynced }) => {
      if (!isSynced) return;
      if (!hasInitialSync) {
        hasInitialSync = true;
        return;
      }
      onChange();
    },
  });
}

export async function createSupportTicket(input: {
  userId: string;
  submitterRole: SupportRole;
  againstUserId: string;
  complaint: string;
}) {
  const complaint = input.complaint.trim();
  if (complaint.length < 10) {
    throw new Error("Please describe the issue in at least 10 characters.");
  }
  const id = await nearFixCommand("SUPPORT", {
    role: input.submitterRole,
    complaint: input.againstUserId.trim()
      ? `${complaint} (reported account: ${input.againstUserId.trim()})`
      : complaint,
  });
  const { data, errors } = await client.models.Support.get({ id });
  throwModelErrors(errors, "Unable to load support request.");
  if (!data) throw new Error("Support request unavailable.");
  return data;
}

export async function listAdminSupportTickets() {
  const { data, errors } = await client.models.Support.list({ limit: 500 });
  throwModelErrors(errors, "Unable to load support tickets.");
  return (data ?? [])
    .filter((ticket) => ticket !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateAdminSupportTicket(input: {
  id: string;
  status: "OPEN" | "IN_REVIEW" | "RESOLVED";
  adminResponse: string;
  resolvedBy: string;
}) {
  const previous = await client.models.Support.get({ id: input.id });
  throwModelErrors(previous.errors, "Unable to load ticket before updating.");
  if (!previous.data) throw new Error("Support ticket not found.");
  const result = await client.models.Support.update({
    id: input.id,
    status: input.status,
    adminResponse: input.adminResponse.trim() || null,
    resolvedBy: input.status === "RESOLVED" ? input.resolvedBy : null,
    resolvedAt: input.status === "RESOLVED" ? new Date().toISOString() : null,
  } as unknown as Parameters<typeof client.models.Support.update>[0]);
  throwModelErrors(result.errors, "Unable to update support ticket.");
  if (!result.data) throw new Error("Support ticket was not updated.");
  await recordAdminAuditLog({
    action: "SUPPORT_TICKET_UPDATED",
    entityType: "SUPPORT",
    entityId: input.id,
    entityName: `Support ticket ${input.id}`,
    oldValues: {
      status: previous.data.status,
      adminResponse: previous.data.adminResponse,
    },
    newValues: {
      status: result.data.status,
      adminResponse: result.data.adminResponse,
    },
  });
  return result.data;
}
