import { Navigate, Outlet } from "react-router-dom";
import { roleHome } from "@/lib/roles";
import {
  SessionLoading,
  SessionProblem,
  useRouteSession,
} from "@/components/Auth/RouteSession";
export default function PublicRoute() {
  const session = useRouteSession();
  if (session.loading) return <SessionLoading />;
  if (session.problem)
    return <SessionProblem message={session.problem} retry={session.retry} />;
  if (session.signedIn && session.activeRole)
    return <Navigate to={roleHome(session.activeRole)} replace />;
  if (session.signedIn)
    return (
      <SessionProblem
        message="No authorized workspace."
        retry={session.retry}
      />
    );
  return <Outlet />;
}
