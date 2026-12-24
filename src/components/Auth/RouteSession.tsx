import { useEffect, useState } from "react";
import { useCurrentUser } from "@/context/UserContext";
import { getCurrentAuthSession, signOutCurrentUser } from "@/data/userServices";
import { workspaceRole, type Role } from "@/lib/roles";
import Loader from "@/components/common/Loader";
export function useRouteSession() {
  const {
    currentUser,
    role,
    setRole,
    profileLoading,
    profileError,
    retryProfile,
  } = useCurrentUser();
  const [session, setSession] = useState<{
    authenticated: boolean;
    groups: string[];
  } | null>(null);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    setSession(null);
    setError("");
    void getCurrentAuthSession()
      .then((value) => {
        if (active) setSession(value);
      })
      .catch(() => {
        if (active) {
          setError("Unable to verify your authentication. Try again.");
          setSession({ authenticated: false, groups: [] });
        }
      });
    return () => {
      active = false;
    };
  }, [currentUser?.id, currentUser?.activeRole, revision]);
  const activeRole: Role | null =
    session?.authenticated && currentUser && currentUser.status !== "SUSPENDED"
      ? workspaceRole(session.groups, currentUser.activeRole)
      : null;
  useEffect(() => {
    setRole((previous) =>
      activeRole
        ? previous?.length === 1 && previous[0] === activeRole
          ? previous
          : [activeRole]
        : null,
    );
  }, [activeRole, setRole]);
  const profileProblem =
    session?.authenticated && !currentUser && !profileLoading && profileError;
  const problem =
    error ||
    (profileProblem
      ? "Unable to load your profile."
      : currentUser?.status === "SUSPENDED"
        ? "This account is suspended. Contact NearFix support."
        : session?.authenticated && currentUser && !activeRole
          ? "No authorized workspace. Contact NearFix support."
          : "");
  return {
    loading:
      !session ||
      Boolean(session.authenticated && profileLoading && !currentUser) ||
      Boolean(activeRole && role?.[0] !== activeRole),
    signedIn: session?.authenticated ?? false,
    activeRole,
    problem,
    retry: () => {
      retryProfile();
      setRevision((x) => x + 1);
    },
  };
}
export function SessionLoading() {
  return (
    <div className="grid min-h-screen place-items-center">
      <Loader label="Checking your session…" />
    </div>
  );
}
export function SessionProblem({
  message,
  retry,
}: {
  message: string;
  retry: () => void;
}) {
  return (
    <div className="grid min-h-screen place-items-center p-4">
      <div className="max-w-md space-y-4 rounded-2xl border border-line bg-[var(--panel)] p-6 text-[var(--text)]">
        <h1 className="text-xl font-semibold">Account access</h1>
        <p role="alert">{message}</p>
        <button
          onClick={retry}
          className="rounded-lg bg-primary px-4 py-2 text-white"
        >
          Retry
        </button>
        <button
          onClick={() =>
            void signOutCurrentUser()
              .then(() => window.location.assign("/login"))
              .catch(retry)
          }
          className="ml-3 underline"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
