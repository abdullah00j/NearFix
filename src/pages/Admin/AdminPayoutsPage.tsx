import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import {
  DataTable,
  Panel,
  RefreshButton,
  StatCard,
} from "@/components/Pages/ADMIN/Shared";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import { useAdmin } from "@/context/AdminContext";

const money = (amount: number) =>
  new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function AdminPayoutsPage() {
  const { data, loading, refresh } = useAdmin();
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const providerById = new Map(
      (data?.providers ?? []).map((provider) => [provider.id, provider]),
    );
    const totals = new Map<
      string,
      { provider: string; completed: number; estimated: number }
    >();
    for (const booking of data?.bookings ?? []) {
      if (booking.status !== "COMPLETED") continue;
      const provider = providerById.get(booking.providerId);
      const key = booking.providerId;
      const current = totals.get(key) ?? {
        provider: provider?.businessName ?? key,
        completed: 0,
        estimated: 0,
      };
      current.completed += 1;
      current.estimated += booking.agreedPrice ?? 0;
      totals.set(key, current);
    }
    const query = search.trim().toLowerCase();
    return [...totals.entries()]
      .map(([providerId, item]) => ({ providerId, ...item }))
      .filter((item) =>
        `${item.provider} ${item.providerId}`.toLowerCase().includes(query),
      )
      .sort((a, b) => b.estimated - a.estimated);
  }, [data?.bookings, data?.providers, search]);
  const totalEstimate = rows.reduce((total, row) => total + row.estimated, 0);
  const completedCount = rows.reduce((total, row) => total + row.completed, 0);
  const download = () => {
    const content = [
      "providerId,provider,completedBookings,estimatedGrossPKR",
      ...rows.map((row) =>
        [
          row.providerId,
          `"${row.provider.replaceAll('"', '""')}"`,
          row.completed,
          row.estimated,
        ].join(","),
      ),
    ].join("\n");
    const url = URL.createObjectURL(
      new Blob([content], { type: "text/csv;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "nearfix-payout-estimates.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto max-w-[1180px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <AdminPageHeader
        title="Commission & payouts"
        description="Review estimated provider gross value from completed bookings. No actual payout or commission ledger is connected yet."
        action={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={download}
              disabled={!rows.length}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2 text-sm font-medium disabled:opacity-50"
            >
              <Download size={15} /> Export CSV
            </button>
            <RefreshButton onClick={() => void refresh()} loading={loading} />
          </div>
        }
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard
          label="Completed bookings"
          value={completedCount}
          detail="From completed booking records"
        />
        <StatCard
          label="Estimated gross value"
          value={money(totalEstimate)}
          detail="Agreed fare recorded on completed bookings"
        />
      </div>
      <Panel
        title={`Provider estimates (${rows.length})`}
        action={
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2">
            <Search size={15} className="text-[var(--muted)]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search providers"
              className="w-36 bg-transparent text-sm outline-none"
            />
          </label>
        }
      >
        <DataTable
          headers={[
            "Provider",
            "Provider ID",
            "Completed bookings",
            "Estimated gross",
          ]}
          isEmpty={!rows.length}
          emptyMessage="No completed bookings to estimate yet."
        >
          {rows.map((row) => (
            <tr key={row.providerId}>
              <td className="px-4 py-3 font-medium">{row.provider}</td>
              <td className="px-4 py-3 text-xs text-[var(--muted)]">
                {row.providerId}
              </td>
              <td className="px-4 py-3">{row.completed}</td>
              <td className="px-4 py-3 font-semibold">
                {money(row.estimated)}
              </td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </section>
  );
}
