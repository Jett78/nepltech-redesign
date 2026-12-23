export const Roles = {
  SUPER_ADMIN: "SUPERADMIN",
  ADMIN: "ADMIN",
  CUSTOMER: "CUSTOMER",
  STAFF: "STAFF",
  EDITOR: "EDITOR",
  HR: "HR",
} as const;

export type RoleName = (typeof Roles)[keyof typeof Roles];

export const LOGIN_ROLES: string[] = [
  Roles.SUPER_ADMIN,
  Roles.ADMIN,
  Roles.EDITOR,
  Roles.HR,
  Roles.STAFF,
];

const EDITOR_PATHS = [
  "/dashboard/hero",
  "/dashboard/home-about",
  "/dashboard/about",
  "/dashboard/contact",
  "/dashboard/cta",
  "/dashboard/stats",
  "/dashboard/services",
  "/dashboard/portfolio",
  "/dashboard/demo-sites",
  "/dashboard/brands",
  "/dashboard/blogs",
  "/dashboard/testimonials",
];

export const DASHBOARD_ACCESS: Record<string, string[]> = {
  [Roles.SUPER_ADMIN]: ["/dashboard"],
  // ADMIN: everything except user management (enforced strictly on the API).
  [Roles.ADMIN]: [
    "/dashboard",
    ...EDITOR_PATHS,
    "/dashboard/company-profile",
    "/dashboard/careers",
    "/dashboard/applicants",
    "/dashboard/pricing",
    "/dashboard/courses",
    "/dashboard/tutors",
    "/dashboard/students",
    "/dashboard/course-inquiries",
    "/dashboard/inbox",
    "/dashboard/audit-requests",
  ],
  [Roles.EDITOR]: EDITOR_PATHS,
  [Roles.HR]: [
    "/dashboard/blogs",
    "/dashboard/careers",
    "/dashboard/applicants",
  ],
  [Roles.STAFF]: ["/dashboard/inbox", "/dashboard/audit-requests"],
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

  const isSuperAdmin = role === Roles.SUPER_ADMIN;
  return paths.some((allowed) => {
    if (allowed === "/dashboard") {
      return isSuperAdmin
        ? path === "/dashboard" || path.startsWith("/dashboard/")
        : path === "/dashboard";
    }
    return path === allowed || path.startsWith(`${allowed}/`);
  });
};

export const allowedHomePath = (role?: string | null): string =>
  allowedPaths(role)[0] || "/admin";
