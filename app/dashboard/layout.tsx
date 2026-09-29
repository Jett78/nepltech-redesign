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
import {
  allowedHomePath,
  canAccessPath,
  isRoleAllowed,
} from "@/constants/roles";
import Cookies from "js-cookie";
import Link from "next/link";
type AdminLayoutProps = {
  children: React.ReactNode;
};

type UserDetailsResponse = {
  success: boolean;
  message?: string;
  data?: { roles?: { name: string }[] };
};

const getRoleNames = (roles?: { name: string }[]): string[] =>
  (roles ?? []).map((role) => role.name);

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const [openSidebar, setOpenSidebar] = useState(false);

  const router = useRouter();

  const [isChecking, setIsChecking] = useState(true);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      const token = Cookies.get("token");
      if (!token) {
        router.replace("/admin");
        return;
      }
      try {
        const res = (await apiClient(API_ROUTES.USER.USER_DETAILS, {
          token,
        })) as UserDetailsResponse;

        if (!res.success) {
          toast.error(res.message || "Session expired");
          router.replace("/admin");
          return;
        }

        const roleNames = getRoleNames(res.data?.roles);
        const userRole = roleNames[0] || Cookies.get("role") || null;

        if (!userRole || !isRoleAllowed(userRole)) {
          toast.error("You are not authorized to access the dashboard");
          router.replace("/admin");
          return;
        }

        setRole(userRole);

        if (!canAccessPath(userRole, pathname)) {
          toast.error("You are not authorized to view this page");
          router.replace(allowedHomePath(userRole));
          return;
        }

        setIsChecking(false);
      } catch (error) {
        console.log("Error while checking User : ", error);
        const cookieRole = Cookies.get("role") || null;

        if (cookieRole && isRoleAllowed(cookieRole)) {
          setRole(cookieRole);
          setIsChecking(false);
        } else {
          router.replace("/admin");
        }
      }
    };

    checkUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isChecking || !role) return;

    if (!canAccessPath(role, pathname)) {
      toast.error("You are not authorized to view this page");
      router.replace(allowedHomePath(role));
    }
  }, [pathname, role, isChecking, router]);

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
          <Sidebar role={role} />
        </div>
      </aside>

      {/* small screen sidebar */}
      <div className="xl:hidden fixed z-[10]">
        <div
          className={`${
            openSidebar ? "translate-x-0" : "-translate-x-full"
          } ease-in-out duration-300 fixed z-[8] top-0 bg-white p-2 pt-6  h-screen overflow-y-scroll w-60 left-0 `}
        >
          <Sidebar role={role} />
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
