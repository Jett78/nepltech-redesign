import { API_ROUTES } from "@/constants/apiRoutes";
import { apiClient } from "@/lib/api-client";

export class AuthService {
  static async superadminLogin(payload: { email: string; password: string }) {
    return await apiClient(API_ROUTES.AUTH.SUPERADMIN_LOGIN, {
      method: "POST",
      body: payload,
    });
  }

  static async sendForgotPasswordLink(email: string) {
    return await apiClient(
      `${API_ROUTES.AUTH.SEND_FORGOT_PASSWORD_LINK}/${email}`,
      {
        method: "GET",
      }
    );
  }

  static async changeForgotPassword(payload: {
    email: string;
    newPassword: string;
    otp: string;
  }) {
    return await apiClient(`${API_ROUTES.AUTH.VERIFY_FORGOT_PASSWORD_OTP}`, {
      method: "PATCH",
      body: payload,
    });
  }
}
