import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import {
  getCurrentAuthSession,
  changeWorkspace,
  signOutCurrentUser,
} from "@/data/userServices";
import { userKeys } from "@/data/userKeys";
import { useCurrentUser } from "@/context/UserContext";
import { validRoles, roleHome } from "@/lib/roles";
export default function WorkspaceControls() {
  const { currentUser, role } = useCurrentUser();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const groups = useQuery({
    queryKey: ["authorized-workspaces", currentUser?.id],
    queryFn: () => getCurrentAuthSession(true),
    enabled: !!currentUser?.id,
    staleTime: 30000,
  });
  const switcher = useMutation({
    mutationFn: (next: "CUSTOMER" | "PROVIDER") =>
      changeWorkspace(currentUser!.id, next),
    onSuccess: (profile, next) => {
      qc.setQueryData(userKeys.currentProfile(), profile);
      navigate(roleHome(next), { replace: true });
    },
  });
  const signout = useMutation({
    mutationFn: signOutCurrentUser,
    onSuccess: () => {
      qc.clear();
      window.location.assign("/login");
    },
  });
  return (
    <section className="mt-10 space-y-4 border-t border-line pt-8">
      <h2 className="text-lg font-semibold">Workspace and account access</h2>
      <p className="text-sm text-[var(--muted)]">
        Your workspace permissions come from Cognito. Refresh access after an
        approved provider application.
      </p>
      <div className="flex flex-wrap gap-3">
        {!role?.includes("ADMIN") &&
          validRoles(groups.data?.groups)
            .filter(
              (next): next is "CUSTOMER" | "PROVIDER" =>
                next !== "ADMIN" && !role?.includes(next),
            )
            .map((next) => (
              <button
                key={next}
                disabled={switcher.isPending}
                onClick={() => switcher.mutate(next)}
                className="rounded-xl bg-primary px-4 py-2 text-white"
              >
                Switch to {next.toLowerCase()}
              </button>
            ))}
        <button
          disabled={groups.isFetching}
          onClick={() => void groups.refetch()}
          className="rounded-xl border border-line px-4 py-2"
        >
          Refresh access
        </button>
        <Link
          to="/notifications"
          className="rounded-xl border border-line px-4 py-2"
        >
          Notifications
        </Link>
        <button
          disabled={signout.isPending}
          onClick={() => signout.mutate()}
          className="rounded-xl border border-line px-4 py-2"
        >
          Sign out on this device
        </button>
      </div>
      {(switcher.error || groups.error || signout.error) && (
        <p role="alert" className="text-sm text-red-600">
          {(switcher.error || groups.error || signout.error)?.message}
        </p>
      )}
      <p className="text-sm text-[var(--muted)]">
        Device inventory and global session management are not configured.
        Account deletion requests can be submitted through support.
      </p>
      <Link to="/support" className="text-primary underline">
        Contact support
      </Link>
    </section>
  );
}
