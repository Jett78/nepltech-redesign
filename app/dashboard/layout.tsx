"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Sidebar from "./sidebar";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import toast, { Toaster } from "react-hot-toast";
import Loading from "../loading";
import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/constants/apiRoutes";
import Cookies from "js-cookie";
import Link from "next/link";
type AdminLayoutProps = {
  children: React.ReactNode;
};
const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const [openSidebar, setOpenSidebar] = useState(false);

  const router = useRouter();

  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const token = Cookies.get("token");
      if (!token) {
        router.push("/admin");
        return;
      }
      try {
        const res = await apiClient(API_ROUTES.USER.USER_DETAILS, {
          token,
        });
        if (!res.success) {
          router.push("/admin");
          toast.error(res.message);
          return;
        } else {
          setIsChecking(false);
        }
      } catch (error) {
        console.log("Error while checking User : ", error);
      }
    };

    checkUser();
  }, []);

  useEffect(() => {
    setOpenSidebar(false);
  }, [pathname]);

  if (isChecking) return <Loading />;

  return (
    <main className="grid grid-cols-12 bg-zinc-50/50 relative">
      <Toaster position="bottom-right" reverseOrder={false} />
      <aside className="bg-white border-r col-span-2 lg:block hidden h-fit min-h-screen sticky top-0">
        {/* company logo */}
        <div className="h-15 bg-zinc-50  border-b flex justify-center items-center">
          <Link href="/">
            <Image
              src="/logo/logo.png"
              alt="logo"
              width={1000}
              height={1000}
              className="w-40 h-10 object-contain"
            />
          </Link>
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
        <div className="flex fixed w-full  items-center gap-2 bg-white shadow-xs  px-4 py-5">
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
        <div className="p-4 mt-14 ">{children}</div>
      </section>
    </main>
  );
};

export default AdminLayout;
