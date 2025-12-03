import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Contact } from "@/types/contact";
import Cookies from "js-cookie";

export class contactService {
  static async fetchAllInbox(page?:number) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }
    const res = await apiClient(`${API_ROUTES.CONTACT.FETCH_ALL_CONTACT}?page=${page}`, {
      method: "GET",
      token,
    });
    const fetchInbox = res.data;
    return fetchInbox;
  }

  static async createContact(payload: Contact) {
    const createContact = await apiClient(
      `${API_ROUTES.CONTACT.CREATE_CONTACT}`,
      {
        method: "POST",
        body: payload,
      }
    );
    return createContact;
  }
  
  static async deleteContact(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteContact = await apiClient(
      `${API_ROUTES.CONTACT.DELETE_CONTACT}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deleteContact;
  }
}
