import { API_ROUTES } from "@/constants/apiRoutes";
import { apiClient } from "@/lib/api-client";

export class analyticsService {
  static async fetchCountValues() {
    const res = await apiClient(`${API_ROUTES.ANALYTICS.FETCH_COUNT_VALUES}`, {
      method: "GET",
    });
    const fetchCount = res?.data || [];
    return fetchCount;
  }

  static async fetchAnalytics() {
    const res = await apiClient(`${API_ROUTES.ANALYTICS.FETCH_ANALYTICS}`, {
      method: "GET",
    });
    const fetchCount = res?.data || [];
    return fetchCount;
  }
}
