import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Testimonial } from "@/types/testimonial";
import Cookies from "js-cookie";

export class testimonialService {
  static async fetchAllTestimonial() {
    const res = await apiClient(
      `${API_ROUTES.TESTIMONIAL.FETCH_ALL_TESTIMONIAL}`,
      {
        method: "GET",
      }
    );
    const fetchTestimonial = res.testimonials;
    return fetchTestimonial;
  }

  static async createTestimonial(payload: Testimonial) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createTestimonial = await apiClient(
      `${API_ROUTES.TESTIMONIAL.CREATE_TESTIMONIAL}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return createTestimonial;
  }

  static async updateTestimonial(payload: Testimonial) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updateTestimonial = await apiClient(
      `${API_ROUTES.TESTIMONIAL.UPDATE_TESTIMONIAL_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      }
    );

    return updateTestimonial;
  }

  static async deleteTestimonial(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteTestimonial = await apiClient(
      `${API_ROUTES.TESTIMONIAL.DELETE_TESTIMONIAL}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deleteTestimonial;
  }
}
