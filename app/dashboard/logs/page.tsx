"use client";
import React, { useCallback, useEffect, useState } from "react";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { API_ROUTES } from "@/constants/apiRoutes";
import Cookies from "js-cookie";

interface AuditLog {
  id: string;
  userName?: string | null;
  userEmail?: string | null;
  roles?: string | null;
  action: string;
  method: string;
  path: string;
  statusCode: number;
  createdAt: string;
}

const METHOD_STYLES: Record<string, string> = {
  POST: "bg-emerald-50 text-emerald-700",
  PUT: "bg-amber-50 text-amber-700",
  PATCH: "bg-amber-50 text-amber-700",
  DELETE: "bg-red-50 text-red-700",
};

export default function LogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const limit = 50;

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (search.trim()) params.set("search", search.trim());
      const res = await fetch(`${API_ROUTES.LOGS}?${params}`, {
        headers: { Authorization: `Bearer ${Cookies.get("token") || ""}` },
      });
      const data = await res.json();
      if (data.success) {
        setLogs(data.logs);
        setTotal(data.total);
      }
    } catch {
      // keep previous list
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    const t = setTimeout(load, search ? 400 : 0);
    return () => clearTimeout(t);
  }, [load, search]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="space-y-4">
      <BreadCrumbs path="logs" page="Activity Logs" />

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 px-4 py-3">
          <h2 className="text-[15px] font-bold text-gray-900">
            Activity Logs ({total})
          </h2>
          <input
            className="w-64 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-secondarymain focus:ring-1 focus:ring-secondarymain/30"
            placeholder="Search user, role or action…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 text-xs uppercase tracking-wide text-zinc-500">
                <th className="px-4 py-3 font-semibold">User</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Action</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-zinc-50 hover:bg-zinc-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{log.userName || "—"}</p>
                    <p className="text-xs text-zinc-500">{log.userEmail || ""}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {log.roles || "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`mr-2 rounded px-1.5 py-0.5 text-[10px] font-bold ${METHOD_STYLES[log.method] || "bg-zinc-100 text-zinc-600"}`}
                    >
                      {log.method}
                    </span>
                    <span className="text-gray-900">{log.action}</span>
                    <p className="mt-0.5 text-xs text-zinc-400">{log.path}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={log.statusCode < 400 ? "text-emerald-600" : "text-red-600"}>
                      {log.statusCode}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-zinc-500">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
              {!loading && logs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-zinc-500">
                    No activity yet. Actions in the dashboard will appear here.
                  </td>
                </tr>
              )}
              {loading && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-zinc-500">
                    Loading…
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-3 text-sm">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-md border border-zinc-300 px-3 py-1.5 font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-zinc-500">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-md border border-zinc-300 px-3 py-1.5 font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
