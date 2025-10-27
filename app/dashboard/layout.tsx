"use client";
import Image from "next/image";
import React from "react";
import Sidebar from "./sidebar";

type AdminLayoutProps = {
  children: React.ReactNode;
};
const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <main className="grid grid-cols-12 bg-zinc-50/50">
      <section className="bg-white border-r shadow-sm col-span-2 lg:block hidden h-fit min-h-screen sticky top-0">
        {/* company logo */}
        <div className="h-16 bg-[#F7F7F7] border flex justify-center items-center">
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
      </section>

      {/* main content section */}
      <section className="!overflow-y-scroll lg:col-span-10 col-span-full">
        {/* user profile icon */}
        <div className="h-16 bg-white border flex justify-between px-4 items-center">
          <div className="flex items-center gap-2">
            <h2 className="md:text-lg font-bold text-secondarymain">
              Admin Dashboard
            </h2>
          </div>

          <button
            name="logout"
            className="bg-red-500 hover:bg-red-600 ease-in-out duration-500 text-white text-sm font-medium w-fit py-2 px-6 rounded-md  "
          >
            Logout
          </button>
        </div>

        {/* main content */}
        <div className="p-4">{children}</div>
      </section>
    </main>
  );
};

export default AdminLayout;
