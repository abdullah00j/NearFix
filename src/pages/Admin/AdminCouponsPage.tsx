import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Search, Trash2 } from "lucide-react";
import {
  Panel,
  RefreshButton,
  StatusBadge,
} from "@/components/Pages/ADMIN/Shared";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import { client } from "@/lib/amplify";
import { throwModelErrors } from "@/lib/errors";
import { recordAdminAuditLog } from "@/data/ADMIN/AuditLogServices";
import Loader from "@/components/common/Loader";

const key = ["admin", "coupons"] as const;
type CouponInput = {
  id?: string;
  code: string;
  percentOff: number;
  startsAt: string;
  endsAt: string;
  maxRedemptions: number | null;
  isActive: boolean;
};
const localInput = (value?: string | null) => {
  if (!value) return "";
  const date = new Date(value);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 16);
};

async function listCoupons() {
  const { data, errors } = await client.models.Coupon.list({ limit: 500 });
  throwModelErrors(errors, "Unable to load promotions.");
  return (data ?? [])
    .filter((coupon) => coupon !== null)
    .sort((a, b) => a.code.localeCompare(b.code));
}
async function saveCoupon(input: CouponInput) {
  const code = input.code.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,24}$/.test(code))
    throw new Error(
      "Use 3–24 letters, numbers, hyphens or underscores for the code.",
    );
  if (input.percentOff < 1 || input.percentOff > 100)
    throw new Error("Discount must be between 1% and 100%.");
  if (
    input.startsAt &&
    input.endsAt &&
    new Date(input.endsAt) <= new Date(input.startsAt)
  )
    throw new Error("End date must be after the start date.");
  const before = input.id
    ? await client.models.Coupon.get({ id: input.id })
    : null;
  if (before)
    throwModelErrors(before.errors, "Unable to load promotion before editing.");
  const fields = {
    code,
    percentOff: input.percentOff,
    startsAt: input.startsAt ? new Date(input.startsAt).toISOString() : null,
    endsAt: input.endsAt ? new Date(input.endsAt).toISOString() : null,
    maxRedemptions: input.maxRedemptions,
    isActive: input.isActive,
  };
  const result = input.id
    ? await client.models.Coupon.update({
        id: input.id,
        ...fields,
      } as unknown as Parameters<typeof client.models.Coupon.update>[0])
    : await client.models.Coupon.create(
        fields as unknown as Parameters<typeof client.models.Coupon.create>[0],
      );
  throwModelErrors(result.errors, "Unable to save promotion.");
  if (!result.data) throw new Error("Promotion was not saved.");
  await recordAdminAuditLog({
    action: input.id ? "PROMOTION_UPDATED" : "PROMOTION_CREATED",
    entityType: "PROMOTION",
    entityId: result.data.id,
    entityName: result.data.code,
    oldValues: before?.data
      ? {
          code: before.data.code,
          percentOff: before.data.percentOff,
          isActive: before.data.isActive,
        }
      : undefined,
    newValues: {
      code: result.data.code,
      percentOff: result.data.percentOff,
      isActive: result.data.isActive,
      startsAt: result.data.startsAt,
      endsAt: result.data.endsAt,
    },
  });
  return result.data;
}
async function removeCoupon(id: string) {
  const before = await client.models.Coupon.get({ id });
  throwModelErrors(before.errors, "Unable to load promotion before deleting.");
  if (!before.data) throw new Error("Promotion not found.");
  const result = await client.models.Coupon.delete({ id });
  throwModelErrors(result.errors, "Unable to delete promotion.");
  await recordAdminAuditLog({
    action: "PROMOTION_DELETED",
    entityType: "PROMOTION",
    entityId: id,
    entityName: before.data.code,
    oldValues: {
      code: before.data.code,
      percentOff: before.data.percentOff,
      isActive: before.data.isActive,
    },
  });
}

export default function AdminCouponsPage() {
  const qc = useQueryClient();
  const couponsQuery = useQuery({ queryKey: key, queryFn: listCoupons });
  const save = useMutation({
    mutationFn: saveCoupon,
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });
  const remove = useMutation({
    mutationFn: removeCoupon,
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<CouponInput | null>(null);
  const [draft, setDraft] = useState<CouponInput>({
    code: "",
    percentOff: 10,
    startsAt: "",
    endsAt: "",
    maxRedemptions: null,
    isActive: true,
  });
  const rows = (couponsQuery.data ?? []).filter((coupon) =>
    `${coupon.code} ${coupon.percentOff}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const formValue = editing ?? draft;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void save
      .mutateAsync(formValue)
      .then(() => {
        setEditing(null);
        setDraft({
          code: "",
          percentOff: 10,
          startsAt: "",
          endsAt: "",
          maxRedemptions: null,
          isActive: true,
        });
      })
      .catch(() => undefined);
  };

  return (
    <section className="mx-auto max-w-[1180px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <AdminPageHeader
        title="Coupons & promotions"
        description="Create and manage coupon codes. Redemption tracking and checkout application are not connected yet."
        action={
          <RefreshButton
            onClick={() => void couponsQuery.refetch()}
            loading={couponsQuery.isFetching}
          />
        }
      />
      <Panel title={editing ? `Edit ${editing.code}` : "Create a coupon"}>
        <form
          onSubmit={submit}
          className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <label className="space-y-1 text-xs font-medium text-[var(--muted)]">
            Code
            <input
              required
              maxLength={24}
              value={formValue.code}
              onChange={(event) =>
                editing
                  ? setEditing({ ...editing, code: event.target.value })
                  : setDraft({ ...draft, code: event.target.value })
              }
              placeholder="WELCOME10"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm uppercase text-[var(--text)]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[var(--muted)]">
            Discount percent
            <input
              required
              type="number"
              min={1}
              max={100}
              value={formValue.percentOff}
              onChange={(event) =>
                editing
                  ? setEditing({
                      ...editing,
                      percentOff: Number(event.target.value),
                    })
                  : setDraft({
                      ...draft,
                      percentOff: Number(event.target.value),
                    })
              }
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[var(--muted)]">
            Max redemptions
            <input
              type="number"
              min={1}
              value={formValue.maxRedemptions ?? ""}
              onChange={(event) =>
                editing
                  ? setEditing({
                      ...editing,
                      maxRedemptions: event.target.value
                        ? Number(event.target.value)
                        : null,
                    })
                  : setDraft({
                      ...draft,
                      maxRedemptions: event.target.value
                        ? Number(event.target.value)
                        : null,
                    })
              }
              placeholder="Unlimited"
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[var(--muted)]">
            Starts at
            <input
              type="datetime-local"
              value={formValue.startsAt}
              onChange={(event) =>
                editing
                  ? setEditing({ ...editing, startsAt: event.target.value })
                  : setDraft({ ...draft, startsAt: event.target.value })
              }
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[var(--muted)]">
            Ends at
            <input
              type="datetime-local"
              value={formValue.endsAt}
              onChange={(event) =>
                editing
                  ? setEditing({ ...editing, endsAt: event.target.value })
                  : setDraft({ ...draft, endsAt: event.target.value })
              }
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[var(--muted)]">
            Status
            <select
              value={formValue.isActive ? "ACTIVE" : "INACTIVE"}
              onChange={(event) =>
                editing
                  ? setEditing({
                      ...editing,
                      isActive: event.target.value === "ACTIVE",
                    })
                  : setDraft({
                      ...draft,
                      isActive: event.target.value === "ACTIVE",
                    })
              }
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)]"
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </label>
          <div className="flex items-end gap-2">
            <button
              disabled={save.isPending}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              <Plus size={15} />
              {save.isPending
                ? "Saving…"
                : editing
                  ? "Save coupon"
                  : "Create coupon"}
            </button>
            {editing && (
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg border border-[var(--line)] px-3 py-2 text-sm"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </Panel>
      <Panel
        title={`Promotions (${rows.length})`}
        action={
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2">
            <Search size={15} className="text-[var(--muted)]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search code"
              className="w-32 bg-transparent text-sm outline-none"
            />
          </label>
        }
      >
        {couponsQuery.isLoading ? (
          <Loader label="Loading coupons..." />
        ) : !rows.length ? (
          <p className="p-8 text-center text-sm text-[var(--muted)]">
            No coupons created yet.
          </p>
        ) : (
          <div className="divide-y divide-[var(--line)]">
            {rows.map((coupon) => (
              <div
                key={coupon.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{coupon.code}</h3>
                    <StatusBadge
                      status={coupon.isActive ? "ACTIVE" : "INACTIVE"}
                    />
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {coupon.percentOff}% off ·{" "}
                    {coupon.maxRedemptions
                      ? `up to ${coupon.maxRedemptions} redemptions`
                      : "no redemption cap"}{" "}
                    ·{" "}
                    {coupon.startsAt
                      ? localInput(coupon.startsAt).replace("T", " ")
                      : "starts immediately"}{" "}
                    –{" "}
                    {coupon.endsAt
                      ? localInput(coupon.endsAt).replace("T", " ")
                      : "no end date"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        id: coupon.id,
                        code: coupon.code,
                        percentOff: coupon.percentOff,
                        startsAt: localInput(coupon.startsAt),
                        endsAt: localInput(coupon.endsAt),
                        maxRedemptions: coupon.maxRedemptions,
                        isActive: coupon.isActive ?? true,
                      })
                    }
                    className="rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={remove.isPending}
                    onClick={() => {
                      if (window.confirm(`Delete coupon ${coupon.code}?`))
                        void remove
                          .mutateAsync(coupon.id)
                          .catch(() => undefined);
                    }}
                    aria-label={`Delete ${coupon.code}`}
                    className="rounded-lg border border-rose-500/30 p-2 text-rose-700 disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </section>
  );
}
