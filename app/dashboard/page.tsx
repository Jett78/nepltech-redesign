import SimpleBarChart from "@/components/analysis";
import { MESSAGES } from "@/constants/messages";
import { analyticsService } from "@/services/analyticsService";
import { Analytics, CountValue } from "@/types/analytics";
import { Icon } from "@iconify/react";
import Link from "next/link";

const DashboardOverview = async () => {
  let countValues: CountValue;
  let viewsByCountry: { name: string; views: number }[] = [];

  try {
    countValues = await analyticsService.fetchCountValues();
    const viewsResponse = await analyticsService.fetchAnalytics();
    viewsByCountry = viewsResponse.map((item: Analytics) => ({
      name: item.country,
      views: item._count.country,
    }));
  } catch (error) {
    console.error(MESSAGES.ANALYTICS.ERROR, error);
    countValues = { inbox: 0, portfolio: 0, career: 0, brand: 0 };
  }

  const stats = [
    {
      title: "Total Views",
      num: countValues?.totalViews ?? 0,
      sub: `${countValues?.viewsToday ?? 0} today`,
      icon: "solar:eye-bold",
      accent: "border-t-secondarymain",
    },
    {
      title: "Inbox",
      num: countValues?.inbox ?? 0,
      sub: `${countValues?.unreadInbox ?? 0} unread`,
      href: "/dashboard/inbox",
      icon: "solar:inbox-bold",
      accent: "border-t-primarymain",
    },
    {
      title: "Audit Requests",
      num: countValues?.auditRequests ?? 0,
      sub: `${countValues?.newAuditRequests ?? 0} new`,
      href: "/dashboard/audit-requests",
      icon: "solar:clipboard-check-bold",
      accent: "border-t-[#16a34a]",
    },
    {
      title: "Applicants",
      num: countValues?.applicants ?? 0,
      sub: `${countValues?.career ?? 0} open careers`,
      href: "/dashboard/applicants",
      icon: "solar:case-bold",
      accent: "border-t-secondarymain",
    },
    {
      title: "Portfolio",
      num: countValues?.portfolio ?? 0,
      href: "/dashboard/portfolio",
      icon: "solar:gallery-wide-bold",
      accent: "border-t-secondarymain",
    },
    {
      title: "Services",
      num: countValues?.service ?? 0,
      href: "/dashboard/services",
      icon: "solar:settings-bold",
      accent: "border-t-primarymain",
    },
    {
      title: "Blogs",
      num: countValues?.blog ?? 0,
      href: "/dashboard/blogs",
      icon: "solar:notebook-bold",
      accent: "border-t-[#16a34a]",
    },
    {
      title: "Demo Sites",
      num: countValues?.demoSite ?? 0,
      sub: `${countValues?.brand ?? 0} brands · ${countValues?.testimonial ?? 0} testimonials`,
      href: "/dashboard/demo-sites",
      icon: "solar:monitor-bold",
      accent: "border-t-secondarymain",
    },
  ];

  const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((item) => {
          const card = (
            <div
              className={`h-full rounded-xl border border-zinc-200 border-t-[3px] bg-white p-5 ${item.accent}`}
            >
              <div className="flex items-start justify-between">
                <h2 className="text-3xl font-extrabold text-[#0B2E5C]">
                  {item.num}
                </h2>
                <span className="rounded-full bg-secondarymain/10 p-2 text-secondarymain">
                  <Icon icon={item.icon} width="20" height="20" />
                </span>
              </div>
              <p className="mt-1 text-[13px] font-medium text-zinc-500">
                {item.title}
              </p>
              {item.sub && (
                <p className="mt-0.5 text-xs font-semibold text-secondarymain">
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
        <div className="overflow-x-hidden rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="mb-4 text-[15px] font-bold text-[#0B2E5C]">
            Views — Last 7 Days
          </h2>
          <SimpleBarChart data={countValues?.viewsLast7Days ?? []} />
        </div>
        <div className="overflow-x-hidden rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="mb-4 text-[15px] font-bold text-[#0B2E5C]">
            Visitors by Country
          </h2>
          <SimpleBarChart data={viewsByCountry} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#0B2E5C]">
              Recent Inbox
            </h2>
            <Link
              href="/dashboard/inbox"
              className="text-xs font-bold text-secondarymain hover:text-primarymain"
            >
              View all
            </Link>
          </div>
          {(countValues?.recentInbox ?? []).length === 0 ? (
            <p className="text-sm text-zinc-500">No messages yet.</p>
          ) : (
            <ul className="space-y-3">
              {countValues.recentInbox!.map((item) => (
                <li key={item.id} className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 flex-none rounded-full ${
                      item.isRead ? "bg-zinc-300" : "bg-primarymain"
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

        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#0B2E5C]">
              Recent Audit Requests
            </h2>
            <Link
              href="/dashboard/audit-requests"
              className="text-xs font-bold text-secondarymain hover:text-primarymain"
            >
              View all
            </Link>
          </div>
          {(countValues?.recentAuditRequests ?? []).length === 0 ? (
            <p className="text-sm text-zinc-500">No audit requests yet.</p>
          ) : (
            <ul className="space-y-3">
              {countValues.recentAuditRequests!.map((item) => (
                <li key={item.id} className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-secondarymain/10 text-xs font-extrabold text-[#0B2E5C]">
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

        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="mb-3 text-[15px] font-bold text-[#0B2E5C]">
            Top Pages
          </h2>
          {(countValues?.topPages ?? []).length === 0 ? (
            <p className="text-sm text-zinc-500">No page views recorded yet.</p>
          ) : (
            <ul className="space-y-3">
              {countValues.topPages!.map((page) => (
                <li key={page.path} className="flex items-center gap-2.5">
                  <p className="min-w-0 flex-1 truncate text-sm font-medium text-gray-800">
                    {page.path}
                  </p>
                  <span className="rounded-full bg-secondarymain/10 px-2.5 py-0.5 text-xs font-bold text-[#0B2E5C]">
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
