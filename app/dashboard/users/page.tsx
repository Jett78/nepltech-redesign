"use client";
import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ManagedUser, userService } from "@/services/user-service";

const inputClass =
  "w-full rounded-md border border-zinc-300 bg-white p-2.5 text-sm outline-none focus:border-secondarymain focus:ring-1 focus:ring-secondarymain/30";

const ROLE_DESCRIPTIONS: Record<string, string> = {
  SUPERADMIN: "Full access, including user management",
  ADMIN: "Full access except user management",
  EDITOR: "Website content: hero, about, services, portfolio, blogs",
  HR: "Blogs, careers and applicants",
  STAFF: "Inbox and audit requests",
};

const UsersPage = () => {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [roles, setRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "EDITOR",
  });
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await userService.listUsers();
      setUsers(data.users);
      setRoles(data.roles);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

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

  const handleRoleChange = async (user: ManagedUser, role: string) => {
    try {
      await userService.updateUser(user.id, { role });
      toast.success(`${user.name} is now ${role}`);
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to change role"
      );
      await load();
    }
  };

  const handleToggleActive = async (user: ManagedUser) => {
    try {
      await userService.updateUser(user.id, { isActive: !user.isActive });
      toast.success(
        user.isActive ? `${user.name} deactivated` : `${user.name} activated`
      );
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update user"
      );
    }
  };

  const handleResetPassword = async (user: ManagedUser) => {
    const password = window.prompt(
      `New password for ${user.name} (${user.email}) — minimum 6 characters`
    );
    if (!password) return;
    try {
      await userService.updateUser(user.id, { password });
      toast.success(`Password reset for ${user.name}`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to reset password"
      );
    }
  };

  const handleDelete = async (user: ManagedUser) => {
    if (!window.confirm(`Delete ${user.name} (${user.email}) permanently?`))
      return;
    try {
      await userService.deleteUser(user.id);
      toast.success(`${user.name} deleted`);
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete user"
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-[#0B2E5C]">Users & Roles</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Create dashboard users and control what each role can access. No
          seeding needed — new users can sign in immediately.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-xl border border-zinc-200 bg-white p-6"
      >
        <h2 className="mb-4 text-[15px] font-bold text-[#0B2E5C]">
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
          <input
            className={inputClass}
            type="text"
            placeholder="Temporary password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            minLength={6}
          />
          <select
            className={inputClass}
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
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

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-100 px-6 py-4">
          <h2 className="text-[15px] font-bold text-[#0B2E5C]">
            All Users ({users.length})
          </h2>
        </div>
        {loading ? (
          <p className="px-6 py-8 text-sm text-zinc-500">Loading users…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-zinc-400">
                  <th className="px-6 py-3 font-bold">User</th>
                  <th className="px-3 py-3 font-bold">Role</th>
                  <th className="px-3 py-3 font-bold">Status</th>
                  <th className="px-6 py-3 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t border-zinc-100">
                    <td className="px-6 py-3.5">
                      <div className="font-semibold text-gray-800">
                        {user.name}
                      </div>
                      <div className="text-xs text-zinc-500">{user.email}</div>
                    </td>
                    <td className="px-3 py-3.5">
                      <select
                        className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-[13px] font-semibold text-[#0B2E5C] outline-none focus:border-secondarymain"
                        value={user.roles[0] ?? ""}
                        onChange={(e) =>
                          handleRoleChange(user, e.target.value)
                        }
                      >
                        {roles.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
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
                    <td className="px-6 py-3.5">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleResetPassword(user)}
                          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-secondarymain hover:text-secondarymain"
                        >
                          Reset Password
                        </button>
                        <button
                          onClick={() => handleToggleActive(user)}
                          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-secondarymain hover:text-secondarymain"
                        >
                          {user.isActive ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          onClick={() => handleDelete(user)}
                          className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-primarymain transition-colors hover:border-primarymain hover:bg-primarymain hover:text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsersPage;
