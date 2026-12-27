"use client";
import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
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
  details?: string | null;
  createdAt: string;
}

const METHOD_STYLES: Record<string, string> = {
  POST: "bg-emerald-50 text-emerald-700",
  PUT: "bg-amber-50 text-amber-700",
  PATCH: "bg-amber-50 text-amber-700",
  DELETE: "bg-red-50 text-red-700",
};


const SECTION_LABELS: [RegExp, string][] = [
  [/^\/v1\/users\/roles\//, "role access"],
  [/^\/v1\/users\//, "a user"],
  [/^\/v1\/users$/, "a user"],
  [/^\/v1\/blog/, "a blog"],
  [/^\/v1\/services/, "a service"],
  [/^\/v1\/portfolio/, "a portfolio item"],
  [/^\/v1\/demo-sites/, "a demo site"],
  [/^\/v1\/brand/, "a brand"],
  [/^\/v1\/testimonial/, "a testimonial"],
  [/^\/v1\/career/, "a career opening"],
  [/^\/v1\/pricing-access/, "pricing page access"],
  [/^\/v1\/pricing/, "a pricing package"],
  [/^\/v1\/course/, "a course"],
  [/^\/v1\/tutor/, "a tutor"],
  [/^\/v1\/contact/, "an inbox message"],
  [/^\/v1\/audit-requests/, "an audit request"],
  [/^\/v1\/site-setting/, "company profile"],
  [/^\/v1\/about-page/, "website content"],
  [/^\/v1\/upload/, "an image"],
];

function readableAction(log: AuditLog): string {
  const verb =
    log.method === "POST"
      ? "Created"
      : log.method === "DELETE"
        ? "Deleted"
        : "Updated";
  const match = SECTION_LABELS.find(([re]) => re.test(log.path));
  if (match) {
    const label = match[1];
    const name = log.details?.trim();
    if (label === "role access")
      return name ? `Changed role access of ${name}` : "Changed role access";
    if (label === "company profile") return "Updated company profile";
    if (label === "website content") return "Updated website content";
    if (label === "pricing page access") return "Updated pricing page access";
    if (name) return `${verb} ${label.replace(/^an? /, "")} ${name}`;
    return `${verb} ${label}`;
  }
  // Fallback: strip ids/uuids from the stored action
  return log.action
    .replace(/[0-9a-f]{8}-[0-9a-f-]{27,}/gi, "")
    .replace(/\/+$/, "")
    .trim();
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function LogsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const limit = 50;

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 400);
    return () => clearTimeout(t);
  }, [search]);

  const { data, isLoading: loading } = useQuery({
    queryKey: ["logs", page, debouncedSearch],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (debouncedSearch) params.set("search", debouncedSearch);
      const res = await fetch(`${API_ROUTES.LOGS}?${params}`, {
        headers: { Authorization: `Bearer ${Cookies.get("token") || ""}` },
      });
      const json = await res.json();
      return {
        logs: (json.success ? json.logs : []) as AuditLog[],
        total: (json.success ? json.total : 0) as number,
      };
    },
    placeholderData: (previous) => previous,
  });
  const logs = data?.logs ?? [];
  const total = data?.total ?? 0;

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
                    <span className="text-gray-900">{readableAction(log)}</span>
                    <p className="mt-0.5 text-xs text-zinc-400">{log.path}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        log.statusCode < 400
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {log.statusCode < 400 ? "Success" : "Failed"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-zinc-500">
                    {formatTime(log.createdAt)}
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
              {loading &&
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-b border-zinc-50">
                    {Array.from({ length: 5 }).map((_, c) => (
                      <td key={c} className="px-4 py-3">
                        <div className="h-3.5 w-2/3 animate-pulse rounded bg-zinc-200" />
                      </td>
                    ))}
                  </tr>
                ))}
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
