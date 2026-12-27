"use client";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { createPortal } from "react-dom";
import Cookies from "js-cookie";
import { contactService } from "@/services/inbox-service";
import { useQuery } from "@tanstack/react-query";
import { courseService } from "@/services/course-service";
import { careerService } from "@/services/career-service";
import { canAccessPath } from "@/constants/roles";

const fetchCount = async (key: string) => {
  if (key === "contactUnreadCount") {
    const res = await contactService.fetchUnreadCount();
    return res.count;
  }
  if (key === "studentUnreadCount") {
    const res = await courseService.fetchUnreadCount();
    return res.count;
  }
  if (key === "applicantUnreadCount") {
    const res = await careerService.fetchUnreadCount();
    return res.count;
  }
  if (key === "inquiryUnreadCount") {
    const res = await courseService.fetchUnreadInquiryCount();
    return res.count || 0;
  }
  return 0;
};

type SidebarProps = {
  role?: string | null;
  permissions?: string[] | null;
};

type NavChild = {
  title: string;
  path: string;
  icon: string;
  count?: number;
};

type NavItem = {
  group?: string;
  title: string;
  path?: string;
  icon: string;
  count?: number;
  children?: NavChild[];
};

const Sidebar = ({ role, permissions }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const canSee = (path: string) => canAccessPath(role, path, permissions);

  const isPathActive = (path?: string) => {
    if (!path) return false;
    if (path === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(path);
  };

  const { data: unreadCount } = useQuery({
    queryKey: ["contactUnreadCount"],
    queryFn: () => fetchCount("contactUnreadCount"),
    enabled: canSee("/dashboard/inbox"),
  });
  const { data: studentCount } = useQuery({
    queryKey: ["studentUnreadCount"],
    queryFn: () => fetchCount("studentUnreadCount"),
    enabled: canSee("/dashboard/courses"),
  });
  const { data: applicantCount } = useQuery({
    queryKey: ["applicantUnreadCount"],
    queryFn: () => fetchCount("applicantUnreadCount"),
    enabled: canSee("/dashboard/applicants"),
  });
  const { data: inquiryCount } = useQuery({
    queryKey: ["inquiryUnreadCount"],
    queryFn: () => fetchCount("inquiryUnreadCount"),
    enabled: canSee("/dashboard/course-inquiries"),
  });

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("role");
    Cookies.remove("permissions");
    router.push("/admin");
  };

  const navitems: NavItem[] = [
    {
      group: "Main",
      title: "Overview",
      path: "/dashboard",
      icon: "solar:widget-5-bold",
    },
    {

      title: "Inbox",
      path: "/dashboard/inbox",
      icon: "solar:inbox-bold",
      count: unreadCount ?? 0,
    },
    {
      title: "Audit Requests",
      path: "/dashboard/audit-requests",
      icon: "solar:clipboard-check-bold",
    },
    {
      title: "Company Profile",
      path: "/dashboard/company-profile",
      icon: "solar:buildings-bold",
    },
    {
      title: "Users & Roles",
      path: "/dashboard/users",
      icon: "solar:users-group-two-rounded-bold",
    },
    {
      title: "Activity Logs",
      path: "/dashboard/logs",
      icon: "solar:history-bold",
    },
    {
      group: "Website",
      title: "Website Content",
      icon: "solar:documents-bold",
      children: [
        { title: "Homepage Hero", path: "/dashboard/hero", icon: "solar:home-bold" },
        { title: "Homepage About", path: "/dashboard/home-about", icon: "solar:users-group-rounded-bold" },
        { title: "About Page", path: "/dashboard/about", icon: "solar:info-circle-bold" },
        { title: "Contact Page", path: "/dashboard/contact", icon: "solar:phone-bold" },
        { title: "CTA", path: "/dashboard/cta", icon: "solar:megaphone-bold" },
        { title: "Count Stats", path: "/dashboard/stats", icon: "solar:chart-bold" },
      ],
    },
    { title: "Services", path: "/dashboard/services", icon: "solar:settings-bold" },
    { title: "Portfolio", path: "/dashboard/portfolio", icon: "solar:gallery-wide-bold" },
    { title: "Demo Sites", path: "/dashboard/demo-sites", icon: "solar:monitor-bold" },
    { title: "Brands", path: "/dashboard/brands", icon: "solar:medal-ribbons-star-bold" },
    { title: "Blogs", path: "/dashboard/blogs", icon: "solar:notebook-bold" },
    { title: "Testimonials", path: "/dashboard/testimonials", icon: "solar:chat-round-like-bold" },
    {
      group: "Business",
      title: "Business",
      icon: "solar:case-bold",
      count: applicantCount ?? 0,
      children: [
        { title: "Careers", path: "/dashboard/careers", icon: "solar:case-bold", count: applicantCount ?? 0 },
        { title: "Packages", path: "/dashboard/pricing", icon: "solar:tag-price-bold" },
        { title: "Courses", path: "/dashboard/courses", icon: "solar:book-bold" },
        { title: "Tutors", path: "/dashboard/tutors", icon: "solar:user-speak-bold" },
        { title: "Students", path: "/dashboard/students", icon: "solar:user-id-bold", count: studentCount ?? 0 },
        { title: "Course Inquiries", path: "/dashboard/course-inquiries", icon: "solar:question-circle-bold", count: inquiryCount ?? 0 },
      ],
    },
  ];
  
  const visibleNavItems = navitems
    .filter((item) => {
      if (item.path) return canSee(item.path);
      return (item.children ?? []).some((child) => canSee(child.path));
    })
    .map((item) =>
      item.children
        ? {
            ...item,
            children: item.children.filter((child) => canSee(child.path)),
          }
        : item
    );

  return (
    <main>
      <nav className="mb-6 space-y-1">
        {visibleNavItems.map((item, index) => {
          const children = item.children ?? [];
          const hasChildren = children.length > 0;
          const isActive =
            isPathActive(item.path) ||
            children.some((child) => isPathActive(child.path));
          const isDropdownOpen =
            openDropdown === item.title ||
            (openDropdown === null &&
              children.some((child) => isPathActive(child.path)));

          return (
            <div key={index}>
              {item.group && (
                <div className="flex items-center gap-2 px-2.5 pb-2 pt-5 first:pt-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-zinc-400">
                    {item.group}
                  </p>
                  <span className="h-px flex-1 bg-zinc-100" />
                </div>
              )}
              <button
                onClick={() => {
                  if (hasChildren) {
                    setOpenDropdown(isDropdownOpen ? "__none__" : item.title);
                  } else if (item.path) {
                    router.push(item.path);
                  }
                }}
                className={`relative flex w-full cursor-pointer items-center gap-3 rounded-[10px] px-3 py-2 transition-colors ${
                  isActive
                    ? "bg-[#EAF0FF] font-medium text-gray-900 before:absolute before:left-0 before:top-1/2 before:h-5 before:w-[3px] before:-translate-y-1/2 before:rounded-full before:bg-primarymain"
                    : "text-slate-600 hover:bg-slate-100 hover:text-gray-900"
                }`}
              >
                <Icon
                  icon={item.icon}
                  width="17"
                  height="17"
                  className={`flex-none ${isActive ? "text-gray-900" : "text-slate-500"}`}
                />
                <h2 className="text-[13px] font-normal">{item.title}</h2>

                <div className="flex gap-1 items-center justify-end w-fit ml-auto">
                  {hasChildren && (
                    <Icon
                      icon={
                        isDropdownOpen ? "mdi:chevron-up" : "mdi:chevron-down"
                      }
                      className="ml-auto"
                    />
                  )}

                  {(item.count ?? 0) > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primarymain px-1 text-[11px] font-bold text-white">
                      {item.count}
                    </span>
                  )}
                </div>
              </button>

              {/* Dropdown children */}
              {hasChildren && isDropdownOpen && (
                <div className="ml-[26px] mt-1 space-y-0.5 border-l border-zinc-200 pl-3">
                  {children.map((child, childIndex) => (
                    <Link
                      href={child.path}
                      key={childIndex}
                      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 py-2 transition-colors ${
                        isPathActive(child.path)
                          ? "bg-[#EAF0FF] font-semibold text-gray-900"
                          : "text-slate-600 hover:bg-slate-100 hover:text-gray-900"
                      }`}
                    >
                      <Icon
                        icon={child.icon}
                        width="17"
                        height="17"
                        className="flex-none text-slate-500"
                      />
                      <div className="flex justify-between w-full items-center">
                        <span className="text-[13px] font-medium">
                          {child.title}
                        </span>
                        {(child.count ?? 0) > 0 && (
                          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primarymain px-1 text-[11px] font-bold text-white">
                            {child.count}
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <button
        onClick={() => setShowLogoutConfirm(true)}
        className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-zinc-200 px-3 py-2.5 text-[13px] font-semibold text-zinc-700 transition-colors hover:border-primarymain hover:bg-primarymain hover:text-white"
      >
        <Icon icon="ic:round-logout" width="18" height="18" />
        Logout
      </button>

      {showLogoutConfirm &&
        createPortal(
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5">
            <h3 className="text-base font-bold text-gray-900">Log out?</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              Are you sure you want to log out of the dashboard?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="rounded-md bg-primarymain px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-secondarymain"
              >
                Log out
              </button>
            </div>
          </div>
        </div>,
        document.body
        )}
    </main>
  );
};

export default Sidebar;
