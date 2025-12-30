import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Tutor } from "@/types/tutor";
import Cookies from "js-cookie";

export class tutorService {
  static async fetchAllTutor() {
    const res = await apiClient(`${API_ROUTES.TUTOR.FETCH_ALL_TUTOR}`, {
      method: "GET",
    });
    const fetchTutor = res.tutor;
    return fetchTutor;
  }

  static async fetchById(id: string) {
    const fetchById = await apiClient(
      `${API_ROUTES.TUTOR.FETCH_TUTOR_BY_ID}/${id}`,
      {
        method: "GET",
      }
    );

    return fetchById;
  }

  static async createTutor(payload: Tutor) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createTutor = await apiClient(
      `${API_ROUTES.TUTOR.CREATE_TUTOR}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return createTutor;
  }

  static async updateTutor(payload: Tutor) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updateTutor = await apiClient(
      `${API_ROUTES.TUTOR.UPDATE_TUTOR_BY_ID}/${payload.id}`,
      {
        method: "PUT",
        body: payload,
        token,
      }
    );

    return updateTutor;
  }

  static async deleteTutor(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteTutor = await apiClient(
      `${API_ROUTES.TUTOR.DELETE_TUTOR}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deleteTutor;
  }
}
