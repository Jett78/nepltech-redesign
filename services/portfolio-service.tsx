import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { Portfolio } from "@/types/portfolio";
import Cookies from "js-cookie";

export class portfolioService {
  static async fetchAllPortfolio() {
    const res = await apiClient(`${API_ROUTES.PORTFOLIO.FETCH_ALL_PORTFOLIO}`, {
      method: "GET",
    });
    const fetchPortfolio = res.portfolio.portfolio;
    return fetchPortfolio;
  }

  static async fetchAllPortfolioCategory() {
    const res = await apiClient(
      `${API_ROUTES.PORTFOLIO.FETCH_ALL_PORTFOLIO_CATEGORY}`,
      {
        method: "GET",
      }
    );
    const fetchPortfolioCategory = res.categories;
    return fetchPortfolioCategory;
  }

  static async fetchById(id: string) {
    const fetchById = await apiClient(
      `${API_ROUTES.PORTFOLIO.FETCH_PORTFOLIO_BY_ID}/${id}`,
      {
        method: "GET",
      }
    );

    return fetchById;
  }

  static async fetchPortfolioByCategory(category: string) {
    const res = await apiClient(
      `${API_ROUTES.PORTFOLIO.FETCH_PORTFOLIO_BY_CATEGORY}/${category}`,
      {
        method: "GET",
      }
    );

    const fetchPortfolioByCategory = res.portfolio;

    return fetchPortfolioByCategory;
  }

  static async createPortfolio(payload: Portfolio) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const createPortfolio = await apiClient(
      `${API_ROUTES.PORTFOLIO.CREATE_PORTFOLIO}`,
      {
        method: "POST",
        body: payload,
        token,
      }
    );

    return createPortfolio;
  }

  static async updatePortfolio(payload: Portfolio) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const updatePortfolio = await apiClient(
      `${API_ROUTES.PORTFOLIO.UPDATE_PORTFOLIO_BY_ID}/${payload.id}`,
      {
        method: "PATCH",
        body: payload,
        token,
      }
    );

    return updatePortfolio;
  }

  static async deletePortfolio(id: string) {
    const token = Cookies.get("token");

    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }

    const deletePortfolio = await apiClient(
      `${API_ROUTES.PORTFOLIO.DELETE_PORTFOLIO}/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    return deletePortfolio;
  }
}
