"use client";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import Cookies from "js-cookie";
import { contactService } from "@/services/inbox-service";
import useSWR from "swr";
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

  const { data: unreadCount } = useSWR(
    canSee("/dashboard/inbox") ? "contactUnreadCount" : null,
    fetchCount,
    {
      revalidateOnFocus: true,
    }
  );
  const { data: studentCount } = useSWR(
    canSee("/dashboard/courses") ? "studentUnreadCount" : null,
    fetchCount,
    {
      revalidateOnFocus: true,
    }
  );
  const { data: applicantCount } = useSWR(
    canSee("/dashboard/applicants") ? "applicantUnreadCount" : null,
    fetchCount,
    {
      revalidateOnFocus: true,
    }
  );
  const { data: inquiryCount } = useSWR(
    canSee("/dashboard/course-inquiries") ? "inquiryUnreadCount" : null,
    fetchCount,
    {
      revalidateOnFocus: true,
    }
  );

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
      group: "Website",
      title: "Content",
      icon: "solar:documents-bold",
      children: [
        {
          title: "Homepage Hero",
          path: "/dashboard/hero",
          icon: "solar:home-bold",
        },
        {
          title: "Homepage About",
          path: "/dashboard/home-about",
          icon: "solar:users-group-rounded-bold",
        },
        {
          title: "About Page",
          path: "/dashboard/about",
          icon: "solar:info-circle-bold",
        },
        {
          title: "Contact Page",
          path: "/dashboard/contact",
          icon: "solar:phone-bold",
        },
        {
          title: "CTA",
          path: "/dashboard/cta",
          icon: "solar:megaphone-bold",
        },
        {
          title: "Count Stats",
          path: "/dashboard/stats",
          icon: "solar:chart-bold",
        },
      ],
    },
    {
      group: "Business",
      title: "Careers",
      path: "/dashboard/careers",
      icon: "solar:case-bold",
      count: applicantCount ?? 0,
    },
    {
      title: "Packages",
      path: "/dashboard/pricing",
      icon: "solar:tag-price-bold",
    },
    {
      title: "Services",
      path: "/dashboard/services",
      icon: "solar:settings-bold",
    },
    {
      title: "Courses",
      icon: "solar:square-academic-cap-bold",
      count: studentCount ?? 0,

      children: [
        {
          title: "Courses",
          path: "/dashboard/courses",
          icon: "solar:book-bold",
        },

        {
          title: "Tutors",
          path: "/dashboard/tutors",
          icon: "solar:user-speak-bold",
        },
        {
          title: "Students",
          path: "/dashboard/students",
          icon: "solar:user-id-bold",
          count: studentCount ?? 0,
        },
        {
          title: "Course Inquiries",
          path: "/dashboard/course-inquiries",
          icon: "solar:question-circle-bold",
          count: inquiryCount ?? 0,
        },
      ],
    },

    {
      title: "Portfolio",
      path: "/dashboard/portfolio",
      icon: "solar:gallery-wide-bold",
    },
    {
      title: "Demo Sites",
      path: "/dashboard/demo-sites",
      icon: "solar:monitor-bold",
    },
    {
      title: "Brands",
      path: "/dashboard/brands",
      icon: "solar:medal-ribbons-star-bold",
    },
    {
      title: "Blogs",
      path: "/dashboard/blogs",
      icon: "solar:notebook-bold",
    },
    {
      title: "Testimonials",
      path: "/dashboard/testimonials",
      icon: "solar:chat-round-like-bold",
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
          const isActive = isPathActive(item.path);
          const isDropdownOpen = openDropdown === item.title;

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
                    setOpenDropdown(isDropdownOpen ? null : item.title);
                  } else if (item.path) {
                    router.push(item.path);
                  }
                }}
                className={`group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-all ${
                  isActive
                    ? "bg-[#0B2E5C] text-white"
                    : "text-zinc-600 hover:bg-secondarymain/5 hover:text-[#0B2E5C]"
                }`}
              >
                <span
                  className={`grid h-8 w-8 flex-none place-items-center rounded-lg transition-colors ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-secondarymain/10 text-secondarymain group-hover:bg-secondarymain/15"
                  }`}
                >
                  <Icon icon={item.icon} width="18" height="18" />
                </span>
                <h2 className="text-[13px] font-semibold">{item.title}</h2>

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
                      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors ${
                        isPathActive(child.path)
                          ? "bg-secondarymain/10 font-semibold text-[#0B2E5C]"
                          : "text-zinc-600 hover:bg-secondarymain/5 hover:text-[#0B2E5C]"
                      }`}
                    >
                      <Icon
                        icon={child.icon}
                        width="17"
                        height="17"
                        className="flex-none text-secondarymain"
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
        onClick={handleLogout}
        className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 px-3 py-2.5 text-[13px] font-semibold text-zinc-700 transition-colors hover:border-primarymain hover:bg-primarymain hover:text-white"
      >
        <Icon icon="ic:round-logout" width="18" height="18" />
        Logout
      </button>
    </main>
  );
};

export default Sidebar;
