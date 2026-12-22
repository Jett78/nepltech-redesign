import { API_ROUTES } from "@/constants/apiRoutes";
import { mergeSiteSetting } from "@/constants/site-defaults";
import { SiteSetting } from "@/types/site-setting";

/** Server-side fetch of the company profile with static fallbacks. */
export async function getSiteSetting(): Promise<SiteSetting> {
  const raw = await getRawSiteSetting();
  return mergeSiteSetting(raw);
}

/** The saved profile row only (null when nothing was saved yet). */
export async function getRawSiteSetting(): Promise<SiteSetting | null> {
  try {
    const res = await fetch(API_ROUTES.SITE_SETTING.FETCH_SITE_SETTING, {
      next: { revalidate: 120, tags: ["site-setting"] },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data?.setting as SiteSetting) ?? null;
  } catch {
    return null;
  }
}
