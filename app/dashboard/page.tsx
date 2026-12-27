"use client";
import SimpleBarChart from "@/components/analysis";
import { OverviewSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { analyticsService } from "@/services/analyticsService";
import { Analytics, CountValue } from "@/types/analytics";
import { Icon } from "@iconify/react";
import Link from "next/link";

const DashboardOverview = () => {
  const { data: countValues, isLoading: countsLoading } = useQuery<CountValue>({
    queryKey: ["overview-counts"],
    queryFn: () => analyticsService.fetchCountValues(),
  });
  const { data: viewsByCountry = [] } = useQuery({
    queryKey: ["overview-views-by-country"],
    queryFn: async () => {
      const viewsResponse = await analyticsService.fetchAnalytics();
      return viewsResponse.map((item: Analytics) => ({
        name: item.country,
        views: item._count.country,
      }));
    },
  });

  const stats = [
    {
      title: "Total Views",
      num: countValues?.totalViews ?? 0,
      sub: `${countValues?.viewsToday ?? 0} today`,
      icon: "solar:eye-bold",
    },
    {
      title: "Inbox",
      num: countValues?.inbox ?? 0,
      sub: `${countValues?.unreadInbox ?? 0} unread`,
      href: "/dashboard/inbox",
      icon: "solar:inbox-bold",
    },
    {
      title: "Audit Requests",
      num: countValues?.auditRequests ?? 0,
      sub: `${countValues?.newAuditRequests ?? 0} new`,
      href: "/dashboard/audit-requests",
      icon: "solar:clipboard-check-bold",
    },
    {
      title: "Courses",
      num: countValues?.courses ?? 0,
      sub: `${countValues?.career ?? 0} open careers`,
      href: "/dashboard/courses",
      icon: "solar:square-academic-cap-bold",
    },
    {
      title: "Portfolio",
      num: countValues?.portfolio ?? 0,
      href: "/dashboard/portfolio",
      icon: "solar:gallery-wide-bold",
    },
    {
      title: "Services",
      num: countValues?.service ?? 0,
      href: "/dashboard/services",
      icon: "solar:settings-bold",
    },
    {
      title: "Blogs",
      num: countValues?.blog ?? 0,
      href: "/dashboard/blogs",
      icon: "solar:notebook-bold",
    },
    {
      title: "Demo Sites",
      num: countValues?.demoSite ?? 0,
      sub: `${countValues?.brand ?? 0} brands · ${countValues?.testimonial ?? 0} testimonials`,
      href: "/dashboard/demo-sites",
      icon: "solar:monitor-bold",
    },
  ];

  const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });

  if (countsLoading) return <OverviewSkeleton />;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div>
      <div className="mb-6 rounded-3xl bg-gradient-to-br from-[#0B2E5C] to-[#164B9F] p-4 text-white sm:p-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
          Nepal Tech Innovations
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {greeting}
        </h1>
        <p className="mt-1 text-sm text-white/80">
          Here&apos;s what&apos;s happening on your website today.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {[
            { label: "Views today", value: countValues?.viewsToday ?? 0 },
            { label: "Unread inbox", value: countValues?.unreadInbox ?? 0 },
            { label: "New audits", value: countValues?.newAuditRequests ?? 0 },
          ].map((tile) => (
            <div
              key={tile.label}
              className="rounded-2xl border border-white/25 bg-white/10 px-4 py-3"
            >
              <p className="text-xl font-extrabold leading-none">{tile.value}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/75">
                {tile.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((item) => {
          const card = (
            <div
              className="h-full rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300"
            >
              <div className="flex items-start justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  {item.num}
                </h2>
                <span className="rounded-lg bg-zinc-100 p-2 text-zinc-500">
                  <Icon icon={item.icon} width="20" height="20" />
                </span>
              </div>
              <p className="mt-1 text-[13px] font-medium text-zinc-500">
                {item.title}
              </p>
              {item.sub && (
                <p className="mt-0.5 text-xs font-medium text-zinc-400">
                  {item.sub}
                </p>
              )}
            </div>
          );
          return item.href ? (
            <Link key={item.title} href={item.href} className="block">
              {card}
            </Link>
          ) : (
            <div key={item.title}>{card}</div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="overflow-x-hidden rounded-2xl border border-zinc-200 bg-white p-4">
          <h2 className="mb-4 text-[15px] font-bold text-gray-900">
            Views — Last 7 Days
          </h2>
          <SimpleBarChart data={countValues?.viewsLast7Days ?? []} />
        </div>
        <div className="overflow-x-hidden rounded-2xl border border-zinc-200 bg-white p-4">
          <h2 className="mb-4 text-[15px] font-bold text-gray-900">
            Visitors by Country
          </h2>
          <SimpleBarChart data={viewsByCountry} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-gray-900">
              Recent Inbox
            </h2>
            <Link
              href="/dashboard/inbox"
              className="text-xs font-semibold text-zinc-500 hover:text-gray-900"
            >
              View all
            </Link>
          </div>
          {(countValues?.recentInbox ?? []).length === 0 ? (
            <p className="text-sm text-zinc-500">No messages yet.</p>
          ) : (
            <ul className="space-y-3">
              {countValues!.recentInbox!.map((item) => (
                <li key={item.id} className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 flex-none rounded-full ${
                      item.isRead ? "bg-zinc-200" : "bg-[#0B2E5C]"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-zinc-500">
                      {item.email}
                    </p>
                  </div>
                  <span className="text-xs text-zinc-400">
                    {formatDate(item.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-gray-900">
              Recent Audit Requests
            </h2>
            <Link
              href="/dashboard/audit-requests"
              className="text-xs font-semibold text-zinc-500 hover:text-gray-900"
            >
              View all
            </Link>
          </div>
          {(countValues?.recentAuditRequests ?? []).length === 0 ? (
            <p className="text-sm text-zinc-500">No audit requests yet.</p>
          ) : (
            <ul className="space-y-3">
              {countValues!.recentAuditRequests!.map((item) => (
                <li key={item.id} className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-zinc-100 text-xs font-bold text-gray-900">
                    {item.score ?? "—"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {item.websiteUrl}
                    </p>
                    <p className="truncate text-xs text-zinc-500">
                      {item.name} · {item.status}
                    </p>
                  </div>
                  <span className="text-xs text-zinc-400">
                    {formatDate(item.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4">
          <h2 className="mb-3 text-[15px] font-bold text-gray-900">
            Top Pages
          </h2>
          {(countValues?.topPages ?? []).length === 0 ? (
            <p className="text-sm text-zinc-500">No page views recorded yet.</p>
          ) : (
            <ul className="space-y-3">
              {countValues!.topPages!.map((page) => (
                <li key={page.path} className="flex items-center gap-2.5">
                  <p className="min-w-0 flex-1 truncate text-sm font-medium text-gray-800">
                    {page.path}
                  </p>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-600">
                    {page.views}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
