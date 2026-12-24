export type Role = "CUSTOMER" | "PROVIDER" | "ADMIN";
export function validRoles(groups: unknown): Role[] {
  return Array.isArray(groups)
    ? (["CUSTOMER", "PROVIDER", "ADMIN"] as const).filter((role) =>
        groups.includes(role),
      )
    : [];
}
export function workspaceRole(
  groups: unknown,
  preference: unknown,
): Role | null {
  const roles = validRoles(groups);
  if (roles.includes("ADMIN")) return "ADMIN";
  if (
    (preference === "CUSTOMER" || preference === "PROVIDER") &&
    roles.includes(preference)
  )
    return preference;
  return roles.includes("PROVIDER")
    ? "PROVIDER"
    : roles.includes("CUSTOMER")
      ? "CUSTOMER"
      : null;
}
export function roleHome(role: Role) {
  return role === "ADMIN" ? "/admin" : role === "PROVIDER" ? "/provider" : "/";
}
