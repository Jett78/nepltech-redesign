"use client";
import { API_ROUTES } from "@/constants/apiRoutes";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/dashboard") || pathname.startsWith("/admin")) {
      return;
    }
    const key = `viewed:${pathname}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    fetch(API_ROUTES.ANALYTICS.RECORD_VIEW, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
