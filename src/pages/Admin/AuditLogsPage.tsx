import { useMemo, useState } from "react";
import { Activity, CalendarDays, Search } from "lucide-react";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import { Panel, RefreshButton } from "@/components/Pages/ADMIN/Shared";
import { useAdminAuditLogs } from "@/data/ADMIN/AdminQueries";
import Loader from "@/components/common/Loader";

const modules = [
  "USER",
  "PROVIDER",
  "BOOKING",
  "CATEGORY",
  "SERVICE",
  "CONTENT",
  "BANNER",
  "ADMIN",
  "SETTING",
  "SUPPORT",
  "REVIEW",
  "PROMOTION",
];
const actions = [
  "USER_SUSPENDED",
  "USER_ACTIVATED",
  "USER_STATUS_UPDATED",
  "USER_ROLE_UPDATED",
  "PROVIDER_APPROVED",
  "PROVIDER_REJECTED",
  "PROVIDER_PENDING",
  "PROVIDER_AREA_UPDATED",
  "BOOKING_STATUS_UPDATED",
  "SUPPORT_TICKET_UPDATED",
  "REVIEW_DELETED",
  "PROMOTION_CREATED",
  "PROMOTION_UPDATED",
  "PROMOTION_DELETED",
  "CATEGORY_CREATED",
  "CATEGORY_UPDATED",
  "SERVICE_UPDATED",
  "CONTENT_CREATED",
  "CONTENT_EDITED",
  "CONTENT_PUBLISHED",
  "CONTENT_UNPUBLISHED",
  "CONTENT_DELETED",
  "BANNER_CREATED",
  "BANNER_EDITED",
  "BANNER_PUBLISHED",
  "BANNER_UNPUBLISHED",
  "BANNER_DELETED",
];
const formatDateTime = (value: string) =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

function changes(oldValues?: string | null, newValues?: string | null) {
  const parse = (value?: string | null): Record<string, unknown> => {
    if (!value) return {};
    try {
      return JSON.parse(value) as Record<string, unknown>;
    } catch {
      return {};
    }
  };
  const before = parse(oldValues);
  const after = parse(newValues);
  const keys = [...new Set([...Object.keys(before), ...Object.keys(after)])];
  if (!keys.length) return null;
  return keys.map((key) => ({
    key,
    before: before[key] === undefined ? "—" : String(before[key]),
    after: after[key] === undefined ? "—" : String(after[key]),
  }));
}

export default function AuditLogsPage() {
  const [search, setSearch] = useState("");
  const [entityType, setEntityType] = useState("");
  const [action, setAction] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const filters = useMemo(
    () => ({ search, entityType, action, from, to }),
    [search, entityType, action, from, to],
  );
  const logsQuery = useAdminAuditLogs(filters);
  const statsQuery = useAdminAuditLogs({});
  const logs = logsQuery.data ?? [];
  const allLogs = statsQuery.data ?? [];
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayCount = allLogs.filter(
    (item) => new Date(item.createdAt) >= todayStart,
  ).length;
  const pageSize = 20;
  const pageCount = Math.max(1, Math.ceil(logs.length / pageSize));
  const visible = logs.slice((page - 1) * pageSize, page * pageSize);

  return (
    <section className="mx-auto max-w-[1280px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <AdminPageHeader
        title="Audit logs"
        description="Review durable records of sensitive administrative changes."
        action={
          <RefreshButton
            onClick={() => {
              void logsQuery.refetch();
              void statsQuery.refetch();
            }}
            loading={logsQuery.isFetching || statsQuery.isFetching}
          />
        }
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label="Total events"
          value={allLogs.length.toLocaleString()}
        />
        <StatCard label="Today's events" value={todayCount.toLocaleString()} />
      </div>

      <Panel
        title="Recent activity"
        action={<Activity size={17} className="text-primary" />}
      >
        <div className="grid gap-3 border-b border-[var(--line)] p-4 md:grid-cols-6">
          <label className="relative md:col-span-2">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search admin, action or target"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] py-2 pl-9 pr-3 text-sm outline-none focus:border-primary"
            />
          </label>
          <select
            value={entityType}
            onChange={(event) => {
              setEntityType(event.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm"
          >
            <option value="">All modules</option>
            {modules.map((module) => (
              <option key={module} value={module}>
                {module}
              </option>
            ))}
          </select>
          <select
            value={action}
            onChange={(event) => {
              setAction(event.target.value);
              setPage(1);
            }}
            aria-label="Filter by action"
            className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="">All actions</option>
            {actions.map((item) => (
              <option key={item} value={item}>
                {item.replaceAll("_", " ")}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2 text-xs text-[var(--muted)]">
            <CalendarDays size={14} />
            <input
              aria-label="From date"
              type="date"
              value={from}
              onChange={(event) => {
                setFrom(event.target.value);
                setPage(1);
              }}
              className="min-w-0 bg-transparent text-[var(--text)]"
            />
          </label>
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2 text-xs text-[var(--muted)]">
            <CalendarDays size={14} />
            <input
              aria-label="To date"
              type="date"
              value={to}
              onChange={(event) => {
                setTo(event.target.value);
                setPage(1);
              }}
              className="min-w-0 bg-transparent text-[var(--text)]"
            />
          </label>
        </div>

        {logsQuery.isLoading ? (
          <Loader label="Loading audit records..." />
        ) : visible.length === 0 ? (
          <p className="p-8 text-center text-sm text-[var(--muted)]">
            No audit records match these filters.
          </p>
        ) : (
          <div className="divide-y divide-[var(--line)]">
            {visible.map((log) => {
              const rows = changes(log.oldValues, log.newValues);
              return (
                <article key={log.id} className="p-4 md:p-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">
                          {log.action.replaceAll("_", " ")}
                        </h3>
                        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                          Success
                        </span>
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                          {log.entityType}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        <span className="font-medium text-[var(--text)]">
                          {log.actorName}
                        </span>{" "}
                        · {log.entityName}
                      </p>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        Target ID: {log.entityId} · Admin ID: {log.actorId}
                      </p>
                    </div>
                    <time className="shrink-0 text-sm text-[var(--muted)]">
                      {formatDateTime(log.createdAt)}
                    </time>
                  </div>
                  {rows && (
                    <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--line)]">
                      <table className="w-full min-w-[420px] text-left text-xs">
                        <thead className="bg-[var(--surface)] text-[var(--muted)]">
                          <tr>
                            <th className="px-3 py-2 font-medium">Field</th>
                            <th className="px-3 py-2 font-medium">Previous</th>
                            <th className="px-3 py-2 font-medium">Updated</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--line)]">
                          {rows.map((row) => (
                            <tr key={row.key}>
                              <td className="px-3 py-2 font-medium">
                                {row.key}
                              </td>
                              <td className="px-3 py-2 text-[var(--muted)]">
                                {row.before}
                              </td>
                              <td className="px-3 py-2">{row.after}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {(log.ipAddress || log.userAgent) && (
                    <details className="mt-3 text-xs text-[var(--muted)]">
                      <summary className="cursor-pointer">
                        Request details
                      </summary>
                      <p className="mt-2 break-all">
                        IP: {log.ipAddress || "Unavailable"}
                      </p>
                      <p className="mt-1 break-all">
                        Device: {log.userAgent || "Unavailable"}
                      </p>
                    </details>
                  )}
                </article>
              );
            })}
          </div>
        )}
        {logs.length > pageSize && (
          <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-3 text-sm">
            <span className="text-[var(--muted)]">
              Page {page} of {pageCount} · {logs.length.toLocaleString()}{" "}
              matching records
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-[var(--line)] px-3 py-1.5 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= pageCount}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-[var(--line)] px-3 py-1.5 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </Panel>
    </section>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}
