import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  DataTable,
  Panel,
  RefreshButton,
  StatusBadge,
} from "@/components/Pages/ADMIN/Shared";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import { useAdmin } from "@/context/AdminContext";
import { useUpdateAdminProviderArea } from "@/data/ADMIN/AdminMutation";
import Loader from "@/components/common/Loader";

export default function ServiceAreasPage() {
  const { data, loading, refresh } = useAdmin();
  const updateArea = useUpdateAdminProviderArea();
  const [search, setSearch] = useState("");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const providers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (data?.providers ?? []).filter((provider) =>
      [provider.businessName ?? "", provider.serviceArea ?? "", provider.userId]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [data?.providers, search]);
  const areas = new Set(
    providers.map((provider) => provider.serviceArea?.trim()).filter(Boolean),
  );

  return (
    <section className="mx-auto max-w-[1180px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <AdminPageHeader
        title="Service areas"
        description="Review provider coverage and update the service area shown to customers."
        action={
          <RefreshButton onClick={() => void refresh()} loading={loading} />
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <Summary label="Provider profiles" value={providers.length} />
        <Summary label="Distinct service areas" value={areas.size} />
        <Summary
          label="Approved providers"
          value={
            providers.filter(
              (provider) => provider.verificationStatus === "APPROVED",
            ).length
          }
        />
      </div>
      <Panel
        title={`Provider coverage (${providers.length})`}
        action={
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2">
            <Search size={15} className="text-[var(--muted)]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search provider or area"
              className="w-40 bg-transparent text-sm outline-none"
            />
          </label>
        }
      >
        {loading && !data ? (
          <Loader label="Loading provider areas..." />
        ) : (
          <DataTable
            headers={["Provider", "Coverage", "Verification", "Update area"]}
            isEmpty={!providers.length}
            emptyMessage="No providers match your search."
          >
            {providers.map((provider) => {
              const value = drafts[provider.id] ?? provider.serviceArea ?? "";
              return (
                <tr key={provider.id}>
                  <td className="px-4 py-3">
                    <p className="font-medium">
                      {provider.businessName || "Unnamed provider"}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {provider.userId}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {provider.serviceArea || "Not set"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={provider.verificationStatus} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex min-w-64 gap-2">
                      <input
                        value={value}
                        onChange={(event) =>
                          setDrafts((current) => ({
                            ...current,
                            [provider.id]: event.target.value,
                          }))
                        }
                        aria-label={`Service area for ${provider.businessName ?? provider.id}`}
                        className="min-w-0 flex-1 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 text-sm"
                      />
                      <button
                        type="button"
                        disabled={
                          !value.trim() ||
                          updateArea.isPending ||
                          value === (provider.serviceArea ?? "")
                        }
                        onClick={() =>
                          void updateArea
                            .mutateAsync({
                              id: provider.id,
                              serviceArea: value,
                            })
                            .then(() =>
                              setDrafts((current) => {
                                const next = { ...current };
                                delete next[provider.id];
                                return next;
                              }),
                            )
                            .catch(() => undefined)
                        }
                        className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                      >
                        Save
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </DataTable>
        )}
      </Panel>
    </section>
  );
}

function Summary({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value.toLocaleString()}</p>
    </div>
  );
}
