import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import Cookies from "js-cookie";

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  roles: string[];
  createdAt: string;
}

const token = () => {
  const value = Cookies.get("token");
  if (!value) throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
  return value;
};

export class userService {
  static async listUsers(): Promise<{
    users: ManagedUser[];
    roles: string[];
  }> {
    const res = await apiClient(API_ROUTES.USERS.LIST, {
      method: "GET",
      token: token(),
    });
    return res.data as { users: ManagedUser[]; roles: string[] };
  }

  static async createUser(payload: {
    name: string;
    email: string;
    password: string;
    role: string;
  }): Promise<ManagedUser> {
    const res = await apiClient(API_ROUTES.USERS.CREATE, {
      method: "POST",
      token: token(),
      body: payload,
    });
    return res.data as ManagedUser;
  }

  static async updateUser(
    id: string,
    payload: {
      name?: string;
      role?: string;
      isActive?: boolean;
      password?: string;
    }
  ): Promise<ManagedUser> {
    const res = await apiClient(`${API_ROUTES.USERS.UPDATE}/${id}`, {
      method: "PATCH",
      token: token(),
      body: payload,
    });
    return res.data as ManagedUser;
  }

  static async deleteUser(id: string) {
    return apiClient(`${API_ROUTES.USERS.DELETE}/${id}`, {
      method: "DELETE",
      token: token(),
    });
  }
}
