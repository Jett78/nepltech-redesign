import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { ServiceItem } from "@/types/service";
import Cookies from "js-cookie";

export class serviceService {
  static async fetchAllServices(): Promise<ServiceItem[]> {
    const res = await apiClient(`${API_ROUTES.SERVICE.FETCH_ALL_SERVICES}`, {
      method: "GET",
    });
    return (res.service as ServiceItem[]) ?? [];
  }

  static async fetchById(id: string) {
    const res = await apiClient(
      `${API_ROUTES.SERVICE.FETCH_SERVICE_BY_ID}/${id}`,
      {
        method: "GET",
      }
    );

    return res;
  }

  static async createService(payload: ServiceItem) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createService = await apiClient(
      `${API_ROUTES.SERVICE.CREATE_SERVICE}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return createService;
  }

  static async updateService(payload: ServiceItem) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updateService = await apiClient(
      `${API_ROUTES.SERVICE.UPDATE_SERVICE_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      }
    );

    return updateService;
  }

  static async deleteService(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteService = await apiClient(
      `${API_ROUTES.SERVICE.DELETE_SERVICE}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deleteService;
  }
}
