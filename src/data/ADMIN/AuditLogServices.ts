import { client } from "@/lib/amplify";
import { throwModelErrors } from "@/lib/errors";

export type AuditLogInput = {
  action: string;
  entityType: string;
  entityId: string;
  entityName: string;
  oldValues?: unknown;
  newValues?: unknown;
  metadata?: unknown;
};

export async function recordAdminAuditLog(input: AuditLogInput) {
  const result = await client.mutations.recordAdminAuditLog({
    action: input.action,
    entityType: input.entityType,
    entityId: input.entityId,
    entityName: input.entityName,
    oldValues:
      input.oldValues === undefined ? null : JSON.stringify(input.oldValues),
    newValues:
      input.newValues === undefined ? null : JSON.stringify(input.newValues),
    metadata:
      input.metadata === undefined ? null : JSON.stringify(input.metadata),
  });
  throwModelErrors(
    result.errors,
    "The change was made, but its audit record could not be saved.",
  );
  if (!result.data)
    throw new Error(
      "The change was made, but its audit record could not be saved.",
    );
  return result.data;
}

export type AuditFilters = {
  search?: string;
  entityType?: string;
  action?: string;
  from?: string;
  to?: string;
};

export async function listAdminAuditLogs(filters: AuditFilters = {}) {
  const query = filters.search?.trim();
  const filter: Record<string, unknown> = {};
  if (filters.entityType) filter.entityType = { eq: filters.entityType };
  if (filters.action) filter.action = { eq: filters.action };
  if (filters.from || filters.to) {
    filter.createdAt = {
      ...(filters.from ? { ge: new Date(filters.from).toISOString() } : {}),
      ...(filters.to
        ? { le: new Date(`${filters.to}T23:59:59.999`).toISOString() }
        : {}),
    };
  }
  if (query) {
    filter.or = [
      { actorName: { contains: query } },
      { actorId: { contains: query } },
      { action: { contains: query } },
      { entityType: { contains: query } },
      { entityName: { contains: query } },
      { entityId: { contains: query } },
    ];
  }

  const all = [];
  let nextToken: string | null | undefined;
  do {
    const result = await client.models.AdminAuditLog.list({
      filter: filter as never,
      limit: 1000,
      nextToken,
    });
    throwModelErrors(result.errors, "Unable to load audit records.");
    all.push(...(result.data ?? []).filter((item) => item !== null));
    nextToken = result.nextToken;
  } while (nextToken);
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
