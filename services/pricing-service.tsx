import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Pricing } from "@/types/pricing";
import Cookies from "js-cookie";

export class pricingService {
  static async fetchAllPackages() {
    const res = await apiClient(`${API_ROUTES.PRICING.FETCH_ALL_PACKAGE}`, {
      method: "GET",
    });
    const fetchPackage: Pricing[] = res.package.packages;

    const sortedPackages = fetchPackage.sort(
      (a: Pricing, b: Pricing) => Number(a.order) - Number(b.order)
    );
    console.log("package details : ", sortedPackages);
    return sortedPackages;
  }

  static async fetchById(id: string) {
    const fetchById = await apiClient(
      `${API_ROUTES.PRICING.FETCH_PACKAGE_BY_ID}/${id}`,
      {
        method: "GET",
      }
    );

    return fetchById;
  }

  static async createPackage(payload: Pricing) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createPackage = await apiClient(
      `${API_ROUTES.PRICING.CREATE_PACKAGE}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return createPackage;
  }

  static async updatePackage(payload: Pricing) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updatePackage = await apiClient(
      `${API_ROUTES.PRICING.UPDATE_PACKAGE_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      }
    );

    return updatePackage;
  }

  static async deletePackage(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deletePackage = await apiClient(
      `${API_ROUTES.PRICING.DELETE_PACKAGE}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deletePackage;
  }
}
