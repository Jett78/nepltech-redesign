import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Career, CareerApplication } from "@/types/career";
import Cookies from "js-cookie";

export class careerService {
  static async fetchAllCareer() {
    const res = await apiClient(`${API_ROUTES.CAREER.FETCH_ALL_CAREER}`, {
      method: "GET",
    });
    const fetchCareer = res.career.career;
    return fetchCareer;
  }
  static async fetchById(id: string) {
    const fetchById = await apiClient(
      `${API_ROUTES.CAREER.FETCH_CAREER_BY_ID}/${id}`,
      {
        method: "GET",
      }
    );

    return fetchById;
  }

  static async createCareer(payload: Career) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createCareer = await apiClient(`${API_ROUTES.CAREER.CREATE_CAREER}`, {
      method: "POST",
      body: payload,
      token,
    });

    return createCareer;
  }

  static async applyCareer(payload: CareerApplication) {
    const applyCareer = await apiClient(`${API_ROUTES.CAREER.APPLY_JOB}`, {
      method: "POST",
      body: payload,
    });

    return applyCareer;
  }

  static async updateCareer(payload: Career) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updateCareer = await apiClient(
      `${API_ROUTES.CAREER.UPDATE_CAREER_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      }
    );

    return updateCareer;
  }

  static async deleteCareer(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteCareer = await apiClient(
      `${API_ROUTES.CAREER.DELETE_CAREER}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deleteCareer;
  }

  static async fetchUnreadCount() {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }
    const res = await apiClient(`${API_ROUTES.CAREER.FETCH_UNREAD_COUNT}`, {
      method: "GET",
      token,
    });
    const fetchCount = res.data;
    return fetchCount;
  }

  static async markRead() {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const markRead = await apiClient(`${API_ROUTES.CAREER.FETCH_READ_COUNT}`, {
      method: "PATCH",
      token,
    });

    return markRead;
  }
}
