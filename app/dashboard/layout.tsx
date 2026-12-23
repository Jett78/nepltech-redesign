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
  data?: {
    name?: string;
    email?: string;
    roles?: { name: string }[];
    permissions?: string[];
  };
};

const getRoleNames = (roles?: { name: string }[]): string[] =>
  (roles ?? []).map((role) => role.name);

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const [openSidebar, setOpenSidebar] = useState(false);

  const router = useRouter();

  const [isChecking, setIsChecking] = useState(true);
  const [role, setRole] = useState<string | null>(null);
  const [permissions, setPermissions] = useState<string[] | null>(null);
  const [profile, setProfile] = useState<{
    name?: string;
    email?: string;
  } | null>(null);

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

        const userPermissions = res.data?.permissions ?? null;
        if (!userRole || !isRoleAllowed(userRole, userPermissions)) {
          toast.error("You are not authorized to access the dashboard");
          router.replace("/admin");
          return;
        }

        setRole(userRole);
        setPermissions(userPermissions);
        setProfile({ name: res.data?.name, email: res.data?.email });

        if (!canAccessPath(userRole, pathname, userPermissions)) {
          setIsChecking(false);
          router.replace(allowedHomePath(userRole, userPermissions));
          return;
        }

        setIsChecking(false);
      } catch (error) {
        console.log("Error while checking User : ", error);
        const cookieRole = Cookies.get("role") || null;
        let cookiePermissions: string[] | null = null;
        try {
          cookiePermissions = JSON.parse(
            Cookies.get("permissions") || "null"
          );
        } catch {
          cookiePermissions = null;
        }

        if (cookieRole && isRoleAllowed(cookieRole, cookiePermissions)) {
          setRole(cookieRole);
          setPermissions(cookiePermissions);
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

    if (!canAccessPath(role, pathname, permissions)) {
      toast.error("You are not authorized to view this page");
      router.replace(allowedHomePath(role, permissions));
    }
  }, [pathname, role, permissions, isChecking, router]);

  useEffect(() => {
    setOpenSidebar(false);
  }, [pathname]);

  if (isChecking) return <Loading />;

  return (
    <main className="grid grid-cols-12 bg-[#F6F8FC] relative">
      <Toaster position="bottom-right" reverseOrder={false} />
      <aside className="col-span-2 hidden h-screen overflow-y-auto border-r border-zinc-200 bg-white sticky top-0 lg:block">
        {/* company logo */}
        <div className="flex h-16 items-center border-b border-zinc-200 px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo/logo.png"
              alt="Nepal Tech Innovations"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <span className="text-sm font-bold text-gray-800">
              Nepal Tech Innovations
            </span>
          </Link>
        </div>

        {/* sidebar menu items */}
        <div className="flex min-h-[calc(100vh-4rem)] flex-col p-3">
          <Sidebar role={role} permissions={permissions} />
          <div className="mt-auto flex items-center gap-3 rounded-2xl bg-[#F1F5FF] p-3">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-[#FFE4E6] text-sm font-bold uppercase text-primarymain">
              {(profile?.name || role || "?").charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#0F172A]">
                {profile?.name || "—"}
              </p>
              <p className="truncate text-xs text-slate-500">
                {profile?.email || role || ""}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* small screen sidebar */}
      <div className="xl:hidden fixed z-[10]">
        <div
          className={`${
            openSidebar ? "translate-x-0" : "-translate-x-full"
          } ease-in-out duration-300 fixed z-[8] top-0 border-r border-zinc-200 bg-white p-3 pt-6 h-screen overflow-y-scroll w-64 left-0 `}
        >
          <Sidebar role={role} permissions={permissions} />
        </div>

        {openSidebar && (
          <div
            onClick={() => setOpenSidebar(false)}
            className="fixed h-screen inset-0 bg-black/40 backdrop-blur-sm z-[5] "
          />
        )}
      </div>

      <section className="!overflow-y-scroll lg:col-span-10 col-span-full">
        <div className="flex fixed w-full items-center gap-3 border-b border-zinc-200 bg-white px-5 py-4 lg:w-[calc(100%-16.666667%)]">
          <span
            className="lg:hidden block"
            onClick={() => setOpenSidebar(!openSidebar)}
          >
            <Icon icon="pajamas:hamburger" width="16" height="16" />
          </span>
          <h2 className="text-sm font-bold tracking-wide text-[#0B2E5C]">
            Admin Dashboard
          </h2>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold leading-tight text-gray-800">
                {profile?.name || "—"}
              </p>
              <p className="text-xs leading-tight text-zinc-500">
                {profile?.email || ""}
              </p>
            </div>
            <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-secondarymain text-sm font-extrabold uppercase text-white">
              {(profile?.name || role || "?").charAt(0)}
            </span>
            <span className="hidden rounded-full bg-secondarymain/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B2E5C] md:inline-block">
              {role}
            </span>
          </div>
        </div>

        {/* main content */}
        <div className="p-5 mt-16">{children}</div>
      </section>
    </main>
  );
};

export default AdminLayout;
