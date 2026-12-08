import { API_ROUTES } from "@/constants/apiRoutes";
import { mergeSiteSetting } from "@/constants/site-defaults";
import { SiteSetting } from "@/types/site-setting";

/** Server-side fetch of the company profile with static fallbacks. */
export async function getSiteSetting(): Promise<SiteSetting> {
  try {
    const res = await fetch(API_ROUTES.SITE_SETTING.FETCH_SITE_SETTING, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return mergeSiteSetting(null);
    const data = await res.json();
    return mergeSiteSetting(data?.setting ?? null);
  } catch {
    return mergeSiteSetting(null);
  }
}
