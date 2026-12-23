"use client";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import Image from "next/image";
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

const Sidebar = ({ role }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const canSee = (path: string) => canAccessPath(role, path);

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
    router.push("/admin");
  };

  const navitems: NavItem[] = [
    {
      group: "Main",
      title: "Overview",
      path: "/dashboard",
      icon: "/icons/overview.png",
    },
    {

      title: "Inbox",
      path: "/dashboard/inbox",
      icon: "/icons/gmail.png",
      count: unreadCount ?? 0,
    },
    {
      title: "Audit Requests",
      path: "/dashboard/audit-requests",
      icon: "/icons/audit.png",
    },
    {
      title: "Company Profile",
      path: "/dashboard/company-profile",
      icon: "/icons/company.png",
    },
    {
      group: "Website",
      title: "Content",
      icon: "/icons/content.png",
      children: [
        {
          title: "Homepage Hero",
          path: "/dashboard/hero",
          icon: "/icons/hero.png",
        },
        {
          title: "Homepage About",
          path: "/dashboard/home-about",
          icon: "/icons/home-about.png",
        },
        {
          title: "About Page",
          path: "/dashboard/about",
          icon: "/icons/about.png",
        },
        {
          title: "Contact Page",
          path: "/dashboard/contact",
          icon: "/icons/contact-page.png",
        },
        {
          title: "CTA",
          path: "/dashboard/cta",
          icon: "/icons/cta.png",
        },
        {
          title: "Count Stats",
          path: "/dashboard/stats",
          icon: "/icons/stats.png",
        },
      ],
    },
    {
      group: "Business",
      title: "Careers",
      path: "/dashboard/careers",
      icon: "/icons/career.png",
      count: applicantCount ?? 0,
    },
    {
      title: "Packages",
      path: "/dashboard/pricing",
      icon: "/icons/price.png",
    },
    {
      title: "Services",
      path: "/dashboard/services",
      icon: "/icons/portfolio.png",
    },
    {
      title: "Courses",
      icon: "/icons/course.png",
      count: studentCount ?? 0,

      children: [
        {
          title: "Courses",
          path: "/dashboard/courses",
          icon: "/icons/course.png",
        },

        {
          title: "Tutors",
          path: "/dashboard/tutors",
          icon: "/icons/tutor.png",
        },
        {
          title: "Students",
          path: "/dashboard/students",
          icon: "/icons/student.png",
          count: studentCount ?? 0,
        },
        {
          title: "Course Inquiries",
          path: "/dashboard/course-inquiries",
          icon: "/icons/query.png",
          count: inquiryCount ?? 0,
        },
      ],
    },

    {
      title: "Portfolio",
      path: "/dashboard/portfolio",
      icon: "/icons/portfolio.png",
    },
    {
      title: "Demo Sites",
      path: "/dashboard/demo-sites",
      icon: "/icons/portfolio.png",
    },
    {
      title: "Brands",
      path: "/dashboard/brands",
      icon: "/icons/brand.png",
    },
    {
      title: "Blogs",
      path: "/dashboard/blogs",
      icon: "/icons/blog.png",
    },
    {
      title: "Testimonials",
      path: "/dashboard/testimonials",
      icon: "/icons/testimonial.png",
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
      <nav className="mb-8 space-y-1">
        {visibleNavItems.map((item, index) => {
          const children = item.children ?? [];
          const hasChildren = children.length > 0;
          const isActive = isPathActive(item.path);
          const isDropdownOpen = openDropdown === item.title;

          return (
            <div key={index}>
              {item.group && (
                <p className="px-2.5 pb-1.5 pt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400 first:pt-1">
                  {item.group}
                </p>
              )}
              <button
                onClick={() => {
                  if (hasChildren) {
                    setOpenDropdown(isDropdownOpen ? null : item.title);
                  } else if (item.path) {
                    router.push(item.path);
                  }
                }}
                className={`${
                  isActive
                    ? "bg-secondarymain/10 text-[#0B2E5C]"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-[#0B2E5C]"
                } flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors`}
              >
                <div className="flex-none">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={1000}
                    height={1000}
                    className="h-5 w-5"
                  />
                </div>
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
                <div className="ml-5 mt-1 space-y-1 border-l border-zinc-200 pl-3">
                  {children.map((child, childIndex) => (
                    <Link
                      href={child.path}
                      key={childIndex}
                      className={`${
                        isPathActive(child.path)
                          ? "bg-secondarymain/10 text-[#0B2E5C]"
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-[#0B2E5C]"
                      } flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors`}
                    >
                      <div className="flex-none">
                        {" "}
                        <Image
                          src={child.icon}
                          alt={child.title}
                          width={1000}
                          height={1000}
                          className="h-5 w-5"
                        />
                      </div>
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
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-zinc-200 px-3 py-2.5 text-[13px] font-semibold text-zinc-700 transition-colors hover:border-primarymain hover:bg-primarymain hover:text-white"
      >
        <Icon icon="ic:round-logout" width="18" height="18" />
        Logout
      </button>
    </main>
  );
};

export default Sidebar;
