import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { PricingAccess } from "@/types/site-setting";
import Cookies from "js-cookie";

export class pricingAccessService {
  static async fetchPricingAccess(): Promise<PricingAccess> {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const res = await apiClient(
      `${API_ROUTES.PRICING_ACCESS.FETCH_PRICING_ACCESS}`,
      {
        method: "GET",
        token,
      }
    );

    return (res.pricingAccess as PricingAccess) ?? {
      username: "",
      passwordSet: false,
    };
  }

  static async updatePricingAccess(payload: {
    username: string;
    password?: string;
  }): Promise<PricingAccess> {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const res = await apiClient(
      `${API_ROUTES.PRICING_ACCESS.CREATE_OR_UPDATE_PRICING_ACCESS}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return (res.pricingAccess as PricingAccess) ?? {
      username: payload.username,
      passwordSet: true,
    };
  }
}
