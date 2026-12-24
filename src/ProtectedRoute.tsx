import { Navigate, Outlet } from "react-router-dom";
import { roleHome, type Role } from "@/lib/roles";
import {
  SessionLoading,
  SessionProblem,
  useRouteSession,
} from "@/components/Auth/RouteSession";
export default function ProtectedRoute({
  allowedRoles,
}: {
  allowedRoles: Role[];
}) {
  const session = useRouteSession();
  if (session.loading) return <SessionLoading />;
  if (session.problem)
    return <SessionProblem message={session.problem} retry={session.retry} />;
  if (!session.signedIn) return <Navigate to="/login" replace />;
  if (!session.activeRole)
    return (
      <SessionProblem
        message="No authorized workspace."
        retry={session.retry}
      />
    );
  return allowedRoles.includes(session.activeRole) ? (
    <Outlet />
  ) : (
    <Navigate to={roleHome(session.activeRole)} replace />
  );
}
