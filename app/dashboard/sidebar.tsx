import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <main>
      <nav>
        {navitems.map((item, index) => (
          <Link
            href={item.path}
            key={index}
            className={`${
              pathname === item.path
                ? "bg-primarymain    text-white "
                : "hover:bg-zinc-100 "
            } flex  items-center gap-2 p-2`}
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
            <h2 className="font-medium text-xs ">{item.title}</h2>
          </Link>
        ))}
      </nav>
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
    icon: "/icons/customer.png",
  },
  {
    title: "Brands",
    path: "/dashboard/brands",
    icon: "/icons/certificate.png",
  },

  {
    title: "Careers",
    path: "/dashboard/careers",
    icon: "/icons/certificate.png",
  },
  {
    title: "pricing",
    path: "/dashboard/pricing",
    icon: "/icons/certificate.png",
  },
  {
    title: "Inbox",
    path: "/dashboard/inbox",
    icon: "/icons/certificate.png",
  },
];
