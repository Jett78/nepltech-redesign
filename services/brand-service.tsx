import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Brand } from "@/types/brand";
import Cookies from "js-cookie";

export class brandService {
  static async fetchAllBrand() {
    const res = await apiClient(`${API_ROUTES.BRAND.FETCH_ALL_BRAND}`, {
      method: "GET",
    });
    const fetchBrand = res.brand.brand;
    return fetchBrand;
  }

  static async fetchById(id: string) {
    const fetchBrandById = await apiClient(
      `${API_ROUTES.BRAND.FETCH_BRAND_BY_ID}/${id}`,
      {
        method: "GET",
      }
    );
    return fetchBrandById;
  }

  static async createBrand(payload: Brand) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createBrand = await apiClient(`${API_ROUTES.BRAND.CREATE_BRAND}`, {
      method: "POST",
      body: payload,
      token,
    });

    return createBrand;
  }

  static async updateBrand(payload: Brand) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updateBrand = await apiClient(
      `${API_ROUTES.BRAND.UPDATE_BRAND_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      }
    );

    return updateBrand;
  }

  static async deleteBrand(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteBrand = await apiClient(
      `${API_ROUTES.BRAND.DELETE_BRAND}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deleteBrand;
  }
}
