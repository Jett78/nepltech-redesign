"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Sidebar from "./sidebar";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import { Toaster } from "react-hot-toast";

type AdminLayoutProps = {
  children: React.ReactNode;
};
const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const [openSidebar, setOpenSidebar] = useState(false);

  useEffect(() => {
    setOpenSidebar(false);
  }, [pathname]);
  return (
    <main className="grid grid-cols-12 bg-zinc-50/50 relative">
      <Toaster position="bottom-right" reverseOrder={false}  />
      <aside className="bg-white border-r col-span-2 lg:block hidden h-fit min-h-screen sticky top-0">
        {/* company logo */}
        <div className="h-16   flex justify-center items-center">
          <Image
            src="/logo/logo.png"
            alt="logo"
            width={1000}
            height={1000}
            className="w-40 h-10 object-contain"
          />
        </div>

        {/* sidebar menu items */}
        <div className="space-y-1 p-2">
          <Sidebar />
        </div>
      </aside>

      {/* small screen sidebar */}
      <div className="xl:hidden fixed z-[10]">
        <div
          className={`${
            openSidebar ? "translate-x-0" : "-translate-x-full"
          } ease-in-out duration-300 fixed z-[8] top-0 bg-white p-2 pt-6  h-screen overflow-y-scroll w-60 left-0 `}
        >
          <Sidebar />
        </div>

        {openSidebar && (
          <div
            onClick={() => setOpenSidebar(false)}
            className="fixed h-screen inset-0 bg-black/40 backdrop-blur-sm z-[5] "
          />
        )}
      </div>

      <section className="!overflow-y-scroll lg:col-span-10 col-span-full">
        <div className="flex items-center gap-2 bg-white   px-4 py-5">
          <span
            className="lg:hidden block"
            onClick={() => setOpenSidebar(!openSidebar)}
          >
            <Icon icon="pajamas:hamburger" width="16" height="16" />
          </span>
          <h2 className=" text-sm  font-semibold  tracking-wide  ">
            Admin Dashboard
          </h2>
        </div>

        {/* main content */}
        <div className="p-4 ">{children}</div>
      </section>
    </main>
  );
};

export default AdminLayout;
