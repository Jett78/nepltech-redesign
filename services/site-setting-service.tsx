import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { SiteSetting } from "@/types/site-setting";
import Cookies from "js-cookie";

export class siteSettingService {
  static async fetchSiteSetting(): Promise<SiteSetting | null> {
    const res = await apiClient(`${API_ROUTES.SITE_SETTING.FETCH_SITE_SETTING}`, {
      method: "GET",
    });
    return (res.setting as SiteSetting) ?? null;
  }

  static async updateSiteSetting(payload: SiteSetting) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const res = await apiClient(
      `${API_ROUTES.SITE_SETTING.CREATE_OR_UPDATE_SETTING}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return res;
  }
}
