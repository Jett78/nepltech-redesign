import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { DemoSite } from "@/types/demo-site";
import Cookies from "js-cookie";

export class demoSiteService {
  static async fetchAllDemoSite() {
    const res = await apiClient(`${API_ROUTES.DEMO_SITES.FETCH_ALL_DEMO_SITES}`, {
      method: "GET",
    });
    const fetchDemoSite = res.demoSite.demoSites;
    return fetchDemoSite;
  }

  static async fetchAllDemoSiteCategory() {
    const res = await apiClient(
      `${API_ROUTES.DEMO_SITES.FETCH_ALL_DEMO_SITE_CATEGORY}`,
      {
        method: "GET",
      }
    );
    const fetchDemoSiteCategory = res.categories;
    return fetchDemoSiteCategory;
  }

  static async fetchById(id: string) {
    const fetchById = await apiClient(
      `${API_ROUTES.DEMO_SITES.FETCH_DEMO_SITE_BY_ID}/${id}`,
      {
        method: "GET",
      }
    );

    return fetchById;
  }

  static async fetchDemoSiteByCategory(category: string) {
    const res = await apiClient(
      `${API_ROUTES.DEMO_SITES.FETCH_DEMO_SITE_BY_CATEGORY}/${category}`,
      {
        method: "GET",
      }
    );

    const fetchDemoSiteByCategory = res.demoSite.demoSites;

    return fetchDemoSiteByCategory;
  }

  static async createDemoSite(payload: DemoSite) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createDemoSite = await apiClient(
      `${API_ROUTES.DEMO_SITES.CREATE_DEMO_SITE}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return createDemoSite;
  }

  static async updateDemoSite(payload: DemoSite) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updateDemoSite = await apiClient(
      `${API_ROUTES.DEMO_SITES.UPDATE_DEMO_SITE_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      }
    );

    return updateDemoSite;
  }

  static async deleteDemoSite(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteDemoSite = await apiClient(
      `${API_ROUTES.DEMO_SITES.DELETE_DEMO_SITE}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deleteDemoSite;
  }
}
