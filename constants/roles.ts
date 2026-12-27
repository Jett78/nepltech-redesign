export const Roles = {
  SUPER_ADMIN: "SUPERADMIN",
  ADMIN: "ADMIN",
  STAFF: "STAFF",
  EDITOR: "EDITOR",
  HR: "HR",
} as const;

export type RoleName = (typeof Roles)[keyof typeof Roles];

/** Dashboard path → permission key required to access it. */
export const PATH_PERMISSIONS: Record<string, string> = {
  "/dashboard": "overview",
  "/dashboard/inbox": "inbox",
  "/dashboard/audit-requests": "audit-requests",
  "/dashboard/company-profile": "company-profile",
  "/dashboard/hero": "content",
  "/dashboard/home-about": "content",
  "/dashboard/about": "content",
  "/dashboard/contact": "content",
  "/dashboard/cta": "content",
  "/dashboard/stats": "content",
  "/dashboard/services": "services",
  "/dashboard/portfolio": "portfolio",
  "/dashboard/demo-sites": "demo-sites",
  "/dashboard/brands": "brands",
  "/dashboard/blogs": "blogs",
  "/dashboard/testimonials": "testimonials",
  "/dashboard/careers": "careers",
  "/dashboard/applicants": "applicants",
  "/dashboard/pricing": "pricing",
  "/dashboard/courses": "courses",
  "/dashboard/tutors": "courses",
  "/dashboard/students": "courses",
  "/dashboard/course-inquiries": "courses",
  "/dashboard/users": "users",
  "/dashboard/logs": "logs",
};

/** Fallback when the API does not return permissions (old backend). */
const DEFAULT_ROLE_PERMISSIONS: Record<string, string[]> = {
  SUPERADMIN: Object.values(PATH_PERMISSIONS),
  ADMIN: Object.values(PATH_PERMISSIONS).filter((k) => k !== "users"),
  EDITOR: [
    "content",
    "services",
    "portfolio",
    "demo-sites",
    "brands",
    "blogs",
    "testimonials",
  ],
  HR: ["blogs", "careers", "applicants"],
  STAFF: ["inbox", "audit-requests"],
  SALES: ["overview", "inbox", "audit-requests", "pricing"],
};

export const effectivePermissions = (
  role?: string | null,
  permissions?: string[] | null
): string[] => {
  if (role === Roles.SUPER_ADMIN) return Object.values(PATH_PERMISSIONS);
  // An array from the API is authoritative — even empty (all access
  // removed). Only fall back to defaults when API sent nothing.
  if (Array.isArray(permissions)) return permissions;
  return (role && DEFAULT_ROLE_PERMISSIONS[role]) || [];
};

export const isRoleAllowed = (
  role?: string | null,
  permissions?: string[] | null
): boolean => effectivePermissions(role, permissions).length > 0;

export const canAccessPath = (
  role: string | null | undefined,
  path: string,
  permissions?: string[] | null
): boolean => {
  if (role === Roles.SUPER_ADMIN) return true;
  const granted = effectivePermissions(role, permissions);
  const entry = Object.entries(PATH_PERMISSIONS)
    .filter(([prefix]) => path === prefix || path.startsWith(`${prefix}/`))
    .sort((a, b) => b[0].length - a[0].length)[0];
  if (!entry) return false;
  return granted.includes(entry[1]);
};

export const allowedHomePath = (
  role?: string | null,
  permissions?: string[] | null
): string => {
  const granted = effectivePermissions(role, permissions);
  const first = Object.entries(PATH_PERMISSIONS).find(([, key]) =>
    granted.includes(key)
  );
  return first ? first[0] : "/admin";
};
