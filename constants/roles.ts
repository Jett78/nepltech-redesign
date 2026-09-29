export const Roles = {
  SUPER_ADMIN: "SUPERADMIN",
  ADMIN: "ADMIN",
  CUSTOMER: "CUSTOMER",
  STAFF: "STAFF",
  EDITOR: "EDITOR",
  HR: "HR",
} as const;

export type RoleName = (typeof Roles)[keyof typeof Roles];

export const LOGIN_ROLES: string[] = [Roles.SUPER_ADMIN, Roles.HR];

export const DASHBOARD_ACCESS: Record<string, string[]> = {
  [Roles.SUPER_ADMIN]: ["/dashboard"],
  [Roles.HR]: [
    "/dashboard/blogs",
    "/dashboard/careers",
    "/dashboard/applicants",
  ],
};

export const isRoleAllowed = (role?: string | null): boolean =>
  !!role && LOGIN_ROLES.includes(role);

export const allowedPaths = (role?: string | null): string[] =>
  (role && DASHBOARD_ACCESS[role]) || [];

export const canAccessPath = (
  role: string | null | undefined,
  path: string
): boolean => {
  const paths = allowedPaths(role);
  if (paths.length === 0) return false;

  return paths.some((allowed) => {
    if (allowed === "/dashboard") {
      return path === "/dashboard" || path.startsWith("/dashboard/");
    }
    return path === allowed || path.startsWith(`${allowed}/`);
  });
};

export const allowedHomePath = (role?: string | null): string =>
  allowedPaths(role)[0] || "/admin";
