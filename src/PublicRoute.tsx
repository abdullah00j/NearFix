
import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Loader from "./components/common/Loader";
import { getCurrentAuthSession } from "@/data/userServices";
import { useCurrentUser } from "./context/UserContext";

type Role = "CUSTOMER" | "PROVIDER" | "ADMIN";

const PublicRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const { role, setRole, currentUser } = useCurrentUser();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const session = await getCurrentAuthSession();

        if (!session.authenticated) {
          setIsAuthenticated(false);
          return;
        }

        const validGroups: Role[] = session.groups.filter(
          (group): group is Role =>
            group === "CUSTOMER" ||
            group === "PROVIDER" ||
            group === "ADMIN",
        );

        const activeRole = currentUser?.activeRole;

        setRole(activeRole ? [activeRole] : validGroups);
        setIsAuthenticated(true);
      } catch {
        setIsAuthenticated(false);
      }
    };

    checkSession();
  }, [setRole, currentUser?.id, currentUser?.activeRole]);

  if (isAuthenticated === null || (isAuthenticated && role === null)) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader label="Checking your session..." />
      </div>
    );
  }

  if (isAuthenticated) {
    const homePath = role?.includes("ADMIN")
      ? "/admin"
      : role?.includes("PROVIDER")
        ? "/provider"
        : "/";

    return <Navigate to={homePath} replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
