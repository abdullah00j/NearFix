import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  DataTable,
  Panel,
  RefreshButton,
} from "@/components/Pages/ADMIN/Shared";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import { useAdmin } from "@/context/AdminContext";
import { useUpdateAdminUserActiveRole } from "@/data/ADMIN/AdminMutation";
import Loader from "@/components/common/Loader";

export default function AdminRolesPage() {
  const { data, loading, refresh } = useAdmin();
  const updateRole = useUpdateAdminUserActiveRole();
  const [search, setSearch] = useState("");
  const users = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (data?.users ?? []).filter((user) =>
      [user.name, user.email, user.id, user.activeRole ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [data?.users, search]);
  const roleCounts = {
    customer:
      data?.users.filter((user) => user.activeRole === "CUSTOMER").length ?? 0,
    provider:
      data?.users.filter((user) => user.activeRole === "PROVIDER").length ?? 0,
    automatic: data?.users.filter((user) => !user.activeRole).length ?? 0,
  };

  return (
    <section className="mx-auto max-w-[1200px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <AdminPageHeader
        title="Roles & permissions"
        description="Manage each account's default workspace role. Provider and admin access permissions still come from verified Cognito group membership."
        action={
          <RefreshButton onClick={() => void refresh()} loading={loading} />
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <Summary label="Customer workspace" value={roleCounts.customer} />
        <Summary label="Provider workspace" value={roleCounts.provider} />
        <Summary
          label="Automatic group selection"
          value={roleCounts.automatic}
        />
      </div>
      <Panel
        title={`Account workspace assignments (${users.length})`}
        action={
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2">
            <Search size={15} className="text-[var(--muted)]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search users"
              className="w-36 bg-transparent text-sm outline-none"
            />
          </label>
        }
      >
        {loading && !data ? (
          <Loader label="Loading accounts..." />
        ) : (
          <DataTable
            headers={["Account", "Account status", "Default workspace"]}
            isEmpty={!users.length}
            emptyMessage="No users match your search."
          >
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-3">
                  <p className="font-medium">{user.name}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {user.email} · {user.id}
                  </p>
                </td>
                <td className="px-4 py-3">{user.status}</td>
                <td className="px-4 py-3">
                  <select
                    value={user.activeRole ?? ""}
                    disabled={updateRole.isPending}
                    aria-label={`Default workspace for ${user.name}`}
                    onChange={(event) => {
                      void updateRole
                        .mutateAsync({
                          id: user.id,
                          activeRole:
                            event.target.value === ""
                              ? null
                              : (event.target.value as "CUSTOMER" | "PROVIDER"),
                        })
                        .catch(() => {
                          // MutationCache reports the failure through a toast.
                        });
                    }}
                    className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm"
                  >
                    <option value="">Automatic from account groups</option>
                    <option value="CUSTOMER">Customer workspace</option>
                    <option value="PROVIDER">Provider workspace</option>
                  </select>
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </Panel>
      <p className="text-xs text-[var(--muted)]">
        This setting changes the default workspace selected in NearFix. It does
        not grant or revoke account permissions.
      </p>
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
