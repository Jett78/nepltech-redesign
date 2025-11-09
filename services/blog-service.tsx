import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Blog } from "@/types/blogs";
import Cookies from "js-cookie";

export class blogService {
  static async fetchAllBlogs() {
    const res = await apiClient(`${API_ROUTES.BLOG.FETCH_ALL_BLOG}`, {
      method: "GET",
    });
    const fetchBlog = res.data?.blogs || [];
    return fetchBlog;
  }

  static async fetchBySlug(slug: string) {
    const res = await apiClient(
      `${API_ROUTES.BLOG.FETCH_BLOG_BY_SLUG}/${slug}`,
      {
        method: "GET",
      }
    );
    const fetchBySlug = res?.blog || [];
    return fetchBySlug;
  }

  static async createBlog(payload: Blog) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createBlog = await apiClient(`${API_ROUTES.BLOG.CREATE_BLOG}`, {
      method: "POST",
      body: payload,
      token,
    });

    return createBlog;
  }

  static async updateBlog(payload: Blog) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updateBlog = await apiClient(
      `${API_ROUTES.BLOG.UPDATE_BLOG_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      }
    );

    return updateBlog;
  }

  static async deleteBlog(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deleteBlog = await apiClient(`${API_ROUTES.BLOG.DELETE_BLOG}/${id}`, {
      method: "DELETE",
      token,
    });

    return deleteBlog;
  }
}
