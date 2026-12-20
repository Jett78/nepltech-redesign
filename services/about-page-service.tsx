import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { AboutPageContent } from "@/types/about-page";
import Cookies from "js-cookie";

export class aboutPageService {
  static async fetchAboutPage(): Promise<Partial<AboutPageContent> | null> {
    const res = await apiClient(`${API_ROUTES.ABOUT_PAGE.FETCH_ABOUT_PAGE}`, {
      method: "GET",
    });
    return (res.aboutPage as Partial<AboutPageContent>) ?? null;
  }

  static async updateAboutPage(payload: Partial<AboutPageContent>) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const res = await apiClient(
      `${API_ROUTES.ABOUT_PAGE.CREATE_OR_UPDATE_ABOUT_PAGE}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return res;
  }
}
