"use client";
import React, { useEffect, useState } from "react";
import { TableSkeleton } from "@/components/dashboard-skeletons";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/constants/apiRoutes";
import Cookies from "js-cookie";
import {
  ManagedRole,
  ManagedUser,
  PermissionOption,
  userService,
} from "@/services/user-service";

const inputClass =
  "w-full rounded-md border border-zinc-300 bg-white p-2.5 text-sm outline-none focus:border-secondarymain focus:ring-1 focus:ring-secondarymain/30";

const ROLE_DESCRIPTIONS: Record<string, string> = {
  SUPERADMIN: "Full access, including user management",
  ADMIN: "Full access except user management",
  EDITOR: "Website content: hero, about, services, portfolio, blogs",
  HR: "Blogs, careers and applicants",
  STAFF: "Inbox and audit requests",
  SALES: "Overview, inbox, audit requests and packages/pricing",
};

const UsersPage = () => {
  const queryClient = useQueryClient();
  const { data: usersData, isLoading: loading, error: usersError } = useQuery({
    queryKey: ["users"],
    queryFn: () => userService.listUsers(),
  });
  const users: ManagedUser[] = usersData?.users ?? [];
  const { data: meData } = useQuery({
    queryKey: ["me"],
    queryFn: () =>
      apiClient(API_ROUTES.USER.USER_DETAILS, {
        token: Cookies.get("token") || "",
      }) as Promise<{ data?: { id?: string; email?: string } }>,
  });
  const myId = meData?.data?.id;
  const myEmail = meData?.data?.email;
  const isSelf = (user: ManagedUser) =>
    (myId && user.id === myId) || (myEmail && user.email === myEmail);
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const roles: ManagedRole[] = usersData?.roles ?? [];
  const permissionOptions: PermissionOption[] =
    usersData?.permissions ?? [];
  const [roleForm, setRoleForm] = useState({ name: "", permissions: [] as string[] });
  const [editRole, setEditRole] = useState<ManagedRole | null>(null);
  const [editPermissions, setEditPermissions] = useState<string[]>([]);
  const [deleteRoleTarget, setDeleteRoleTarget] = useState<ManagedRole | null>(null);
  const [toggleTarget, setToggleTarget] = useState<ManagedUser | null>(null);
  const [roleChange, setRoleChange] = useState<{
    user: ManagedUser;
    role: string;
  } | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "EDITOR",
  });
  const [creating, setCreating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ManagedUser | null>(null);
  const [resetTarget, setResetTarget] = useState<ManagedUser | null>(null);
  const [resetPassword, setResetPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [showRoleInfo, setShowRoleInfo] = useState(false);

  const load = async () => {
    await queryClient.invalidateQueries({ queryKey: ["users"] });
  };

  useEffect(() => {
    if (usersError) {
      toast.error(
        usersError instanceof Error
          ? usersError.message
          : "Failed to load users"
      );
    }
  }, [usersError]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await userService.createUser(form);
      toast.success(`User created — ${form.email} can now sign in`);
      setForm({ name: "", email: "", password: "", role: "EDITOR" });
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create user"
      );
    } finally {
      setCreating(false);
    }
  };

  const handleRoleChange = async () => {
    if (!roleChange) return;
    setBusy(true);
    try {
      await userService.updateUser(roleChange.user.id, {
        role: roleChange.role,
      });
      toast.success(`${roleChange.user.name} is now ${roleChange.role}`);
      setRoleChange(null);
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to change role"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleToggleActive = async () => {
    if (!toggleTarget) return;
    setBusy(true);
    try {
      await userService.updateUser(toggleTarget.id, {
        isActive: !toggleTarget.isActive,
      });
      toast.success(
        toggleTarget.isActive
          ? `${toggleTarget.name} deactivated`
          : `${toggleTarget.name} activated`
      );
      setToggleTarget(null);
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update user"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleResetPassword = async () => {
    if (!resetTarget) return;
    setBusy(true);
    try {
      await userService.updateUser(resetTarget.id, {
        password: resetPassword,
      });
      toast.success(`Password reset for ${resetTarget.name}`);
      setResetTarget(null);
      setResetPassword("");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to reset password"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await userService.deleteUser(deleteTarget.id);
      toast.success(`${deleteTarget.name} deleted`);
      setDeleteTarget(null);
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete user"
      );
    } finally {
      setBusy(false);
    }
  };

  const togglePermission = (
    list: string[],
    key: string,
    setList: (next: string[]) => void
  ) =>
    setList(
      list.includes(key) ? list.filter((k) => k !== key) : [...list, key]
    );

  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await userService.createRole(roleForm);
      toast.success(`Role ${roleForm.name.toUpperCase()} created`);
      setRoleForm({ name: "", permissions: [] });
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create role"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateRole = async () => {
    if (!editRole) return;
    setBusy(true);
    try {
      await userService.updateRole(editRole.id, editPermissions);
      toast.success(`${editRole.name} access updated`);
      setEditRole(null);
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update role"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteRole = async () => {
    if (!deleteRoleTarget) return;
    setBusy(true);
    try {
      await userService.deleteRole(deleteRoleTarget.id);
      toast.success(`Role ${deleteRoleTarget.name} deleted`);
      setDeleteRoleTarget(null);
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete role"
      );
    } finally {
      setBusy(false);
    }
  };

  const permissionCheckboxes = (
    selected: string[],
    onToggle: (key: string) => void
  ) => (
    <div className="grid gap-2 sm:grid-cols-2">
      {permissionOptions.map((option) => (
        <label
          key={option.key}
          className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-200 px-3 py-2 text-[13px] font-medium text-zinc-700 transition-colors hover:border-secondarymain/40"
        >
          <input
            type="checkbox"
            className="h-4 w-4 accent-[#164B9F]"
            checked={selected.includes(option.key)}
            onChange={() => onToggle(option.key)}
          />
          {option.label}
        </label>
      ))}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <BreadCrumbs path="users" page="Users & Roles" />
        <button
          onClick={() => setShowRoleInfo(true)}
          aria-label="Role access information"
          title="What can each role access?"
          className="grid h-6 w-6 place-items-center rounded-full bg-zinc-100 text-[13px] font-bold text-zinc-600 transition-colors hover:bg-zinc-200"
        >
          i
        </button>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-zinc-200 bg-white p-4"
      >
        <h2 className="mb-4 text-[15px] font-bold text-gray-900">
          Create User
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <input
            className={inputClass}
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            className={inputClass}
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <div className="relative">
            <input
              className={`${inputClass} pr-10`}
              type={showCreatePassword ? "text" : "password"}
              placeholder="Temporary password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              minLength={6}
            />
            <button
              type="button"
              onClick={() => setShowCreatePassword((v) => !v)}
              aria-label={showCreatePassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-700"
            >
              {showCreatePassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          <select
            className={inputClass}
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            {roles.map((role) => (
              <option key={role.id} value={role.name}>
                {role.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={creating}
            className="rounded-md bg-secondarymain px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primarymain disabled:opacity-50"
          >
            {creating ? "Creating…" : "Create User"}
          </button>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          {ROLE_DESCRIPTIONS[form.role]}
        </p>
      </form>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-100 px-4 py-4">
          <h2 className="text-[15px] font-bold text-gray-900">
            All Users ({users.length})
          </h2>
        </div>
        {loading ? (
          <div className="p-4"><TableSkeleton rows={4} cols={4} /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-zinc-400">
                  <th className="px-4 py-3 font-bold">User</th>
                  <th className="px-3 py-3 font-bold">Role</th>
                  <th className="px-3 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t border-zinc-100">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-gray-800">
                        {user.name}
                      </div>
                      <div className="text-xs text-zinc-500">{user.email}</div>
                    </td>
                    <td className="px-3 py-3.5">
                      {user.roles[0] === "SUPERADMIN" && isSelf(user) ? (
                        <span className="rounded-full bg-secondarymain/10 px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-gray-900">
                          SUPERADMIN
                        </span>
                      ) : (
                      <select
                        className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-[13px] font-semibold text-gray-900 outline-none focus:border-secondarymain"
                        value={user.roles[0] ?? ""}
                        onChange={(e) =>
                          setRoleChange({ user, role: e.target.value })
                        }
                      >
                        {roles
                          .filter(
                            (role) =>
                              role.name !== "SUPERADMIN" ||
                              user.roles[0] === "SUPERADMIN"
                          )
                          .map((role) => (
                            <option key={role.id} value={role.name}>
                              {role.name}
                            </option>
                          ))}
                      </select>
                      )}
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          user.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-primarymain"
                        }`}
                      >
                        {user.isActive ? "ACTIVE" : "INACTIVE"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {isSelf(user) ? (
                        <span className="block text-right text-xs font-semibold text-zinc-400">
                          You
                        </span>
                      ) : (
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setResetTarget(user)}
                          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-secondarymain hover:text-secondarymain"
                        >
                          Reset Password
                        </button>
                        <button
                          onClick={() => setToggleTarget(user)}
                          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-secondarymain hover:text-secondarymain"
                        >
                          {user.isActive ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          onClick={() => setDeleteTarget(user)}
                          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-primarymain transition-colors hover:border-primarymain hover:bg-primarymain hover:text-white"
                        >
                          Delete
                        </button>
                      </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-4">
        <h2 className="text-[15px] font-bold text-gray-900">Roles</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Choose exactly which sections each role can access. Changes apply
          on the user&apos;s next page load.
        </p>
        <div className="mt-4 space-y-3">
          {roles.map((role) => (
            <div
              key={role.id}
              className="flex flex-wrap items-center gap-3 rounded-lg border border-zinc-200 px-4 py-3"
            >
              <span className="rounded-full bg-secondarymain/10 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-gray-900">
                {role.name}
              </span>
              <span className="text-xs text-zinc-500">
                {role.userCount} {role.userCount === 1 ? "user" : "users"} ·{" "}
                {role.name === "SUPERADMIN"
                  ? "full access"
                  : `${role.permissions.length} sections`}
              </span>
              <span className="ml-auto flex gap-2">
                {role.name !== "SUPERADMIN" && (
                  <button
                    onClick={() => {
                      setEditRole(role);
                      setEditPermissions(role.permissions);
                    }}
                    className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-secondarymain hover:text-secondarymain"
                  >
                    Edit Access
                  </button>
                )}
              </span>
            </div>
          ))}
        </div>

      </div>

      {editRole && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-4">
            <h3 className="text-base font-extrabold text-gray-900">
              Edit access — {editRole.name}
            </h3>
            <p className="mb-4 mt-1 text-sm text-zinc-500">
              Choose which dashboard sections this role can access.
            </p>
            {permissionCheckboxes(editPermissions, (key) =>
              togglePermission(editPermissions, key, setEditPermissions)
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setEditRole(null)}
                disabled={busy}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateRole}
                disabled={busy}
                className="rounded-md bg-secondarymain px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primarymain disabled:opacity-50"
              >
                {busy ? "Saving…" : "Save Access"}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteRoleTarget && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-4">
            <h3 className="text-base font-extrabold text-gray-900">
              Delete role?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              The{" "}
              <span className="font-semibold text-gray-800">
                {deleteRoleTarget.name}
              </span>{" "}
              role will be permanently deleted.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setDeleteRoleTarget(null)}
                disabled={busy}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteRole}
                disabled={busy}
                className="rounded-md bg-primarymain px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#b51722] disabled:opacity-50"
              >
                {busy ? "Deleting…" : "Delete Role"}
              </button>
            </div>
          </div>
        </div>
      )}

      {toggleTarget && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-4">
            <h3 className="text-base font-extrabold text-gray-900">
              {toggleTarget.isActive ? "Deactivate user?" : "Activate user?"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              <span className="font-semibold text-gray-800">
                {toggleTarget.name}
              </span>{" "}
              ({toggleTarget.email}){" "}
              {toggleTarget.isActive
                ? "will no longer be able to sign in or use the dashboard until reactivated."
                : "will be able to sign in and use the dashboard again."}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setToggleTarget(null)}
                disabled={busy}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleToggleActive}
                disabled={busy}
                className={`rounded-md px-4 py-2 text-sm font-semibold text-white transition-colors disabled:opacity-50 ${
                  toggleTarget.isActive
                    ? "bg-primarymain hover:bg-[#b51722]"
                    : "bg-secondarymain hover:bg-primarymain"
                }`}
              >
                {busy
                  ? "Saving…"
                  : toggleTarget.isActive
                    ? "Deactivate"
                    : "Activate"}
              </button>
            </div>
          </div>
        </div>
      )}

      {roleChange && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-4">
            <h3 className="text-base font-extrabold text-gray-900">
              Change role?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              <span className="font-semibold text-gray-800">
                {roleChange.user.name}
              </span>{" "}
              will move from{" "}
              <span className="font-semibold text-gray-800">
                {roleChange.user.roles[0]}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-gray-800">
                {roleChange.role}
              </span>
              . Their dashboard access changes immediately.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setRoleChange(null)}
                disabled={busy}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleRoleChange}
                disabled={busy}
                className="rounded-md bg-secondarymain px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primarymain disabled:opacity-50"
              >
                {busy ? "Saving…" : "Change Role"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showRoleInfo && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-4">
            <h3 className="text-base font-extrabold text-gray-900">
              Role Access
            </h3>
            <p className="mt-1 text-sm text-zinc-500">
              What each role can see and do in the dashboard.
            </p>
            <div className="mt-4 space-y-3">
              {Object.entries(ROLE_DESCRIPTIONS).map(([role, description]) => (
                <div
                  key={role}
                  className="rounded-lg border border-zinc-200 px-4 py-3"
                >
                  <span className="rounded-full bg-secondarymain/10 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-gray-900">
                    {role}
                  </span>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-600">
                    {description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowRoleInfo(false)}
                className="rounded-md bg-secondarymain px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primarymain"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-4">
            <h3 className="text-base font-extrabold text-gray-900">
              Delete user?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              <span className="font-semibold text-gray-800">
                {deleteTarget.name}
              </span>{" "}
              ({deleteTarget.email}) will be permanently deleted and will no
              longer be able to sign in. This cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={busy}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={busy}
                className="rounded-md bg-primarymain px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#b51722] disabled:opacity-50"
              >
                {busy ? "Deleting…" : "Delete User"}
              </button>
            </div>
          </div>
        </div>
      )}

      {resetTarget && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-4">
            <h3 className="text-base font-extrabold text-gray-900">
              Reset password
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              Set a new password for{" "}
              <span className="font-semibold text-gray-800">
                {resetTarget.name}
              </span>{" "}
              ({resetTarget.email}).
            </p>
            <div className="relative mt-4">
              <input
                className={`${inputClass} pr-10`}
                type={showResetPassword ? "text" : "password"}
                placeholder="New password (min 6 characters)"
                value={resetPassword}
                onChange={(e) => setResetPassword(e.target.value)}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowResetPassword((v) => !v)}
                aria-label={showResetPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-700"
              >
                {showResetPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => {
                  setResetTarget(null);
                  setResetPassword("");
                }}
                disabled={busy}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleResetPassword}
                disabled={busy || resetPassword.length < 6}
                className="rounded-md bg-secondarymain px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primarymain disabled:opacity-50"
              >
                {busy ? "Saving…" : "Reset Password"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
