"use client";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import Cookies from "js-cookie";

const Sidebar = () => {
  const pathname = usePathname();

  const router = useRouter();

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("role");

    router.push("/admin");
  };
  return (
    <main>
      <nav className="space-y-2 mb-8">
        {navitems.map((item, index) => (
          <Link
            href={item.path}
            key={index}
            className={`${
              pathname === item.path
                ? "bg-blue-400    text-white "
                : "hover:bg-zinc-100 "
            } flex  items-center rounded-md gap-2 p-2`}
          >
            <div className="bg-white p-1 rounded-full">
              {" "}
              <Image
                src={item.icon}
                alt={item.title}
                width={1000}
                height={1000}
                className="h-5 w-5"
              />
            </div>
            <h2 className="font-medium text-xs capitalize ">{item.title}</h2>
          </Link>
        ))}
      </nav>

      <Button onClick={handleLogout} className="bg-primarymain">
        <Icon icon="ic:round-logout" width="24" height="24" />
        Logout
      </Button>
    </main>
  );
};

export default Sidebar;

const navitems = [
  {
    title: "Overview",
    path: "/dashboard",
    icon: "/icons/overview.png",
  },
  {
    title: "Portfolio",
    path: "/dashboard/portfolio",
    icon: "/icons/portfolio.png",
  },
  {
    title: "Brands",
    path: "/dashboard/brands",
    icon: "/icons/brand.png",
  },

  {
    title: "Careers",
    path: "/dashboard/careers",
    icon: "/icons/career.png",
  },
  {
    title: "Courses",
    path: "/dashboard/courses",
    icon: "/icons/course.png",
  },
  {
    title: "Students",
    path: "/dashboard/students",
    icon: "/icons/student.png",
  },
  {
    title: "Tutors",
    path: "/dashboard/tutors",
    icon: "/icons/tutor.png",
  },
  {
    title: "Packages",
    path: "/dashboard/pricing",
    icon: "/icons/price.png",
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
  {
    title: "Inbox",
    path: "/dashboard/inbox",
    icon: "/icons/gmail.png",
  },
];
