import { API_ROUTES } from "@/constants/apiRoutes";
import { apiClient } from "@/lib/api-client";

export class AuthService {
  static async superadminLogin(payload: { email: string; password: string }) {
    return await apiClient(API_ROUTES.AUTH.SUPERADMIN_LOGIN, {
      method: "POST",
      body: payload,
    });
  }
}
