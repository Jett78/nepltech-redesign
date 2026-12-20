import { API_ROUTES } from "@/constants/apiRoutes";
import { MESSAGES } from "@/constants/messages";
import { apiClient } from "@/lib/api-client";
import { AuditRequest, AuditResult, PageSpeedResult } from "@/types/audit";
import Cookies from "js-cookie";

export class auditService {
  static async runAudit(url: string): Promise<AuditResult> {
    const res = await apiClient(`${API_ROUTES.AUDIT.RUN_AUDIT}`, {
      method: "POST",
      body: { url },
    });
    return res.audit as AuditResult;
  }

  static async runPageSpeed(url: string): Promise<PageSpeedResult> {
    const res = await apiClient(`${API_ROUTES.AUDIT.RUN_PAGESPEED}`, {
      method: "POST",
      body: { url },
    });
    return res.pageSpeed as PageSpeedResult;
  }

  static async createAuditRequest(payload: {
    name: string;
    email: string;
    phone?: string;
    websiteUrl: string;
    score?: number;
    checks?: AuditResult["checks"];
  }) {
    const res = await apiClient(`${API_ROUTES.AUDIT.CREATE_AUDIT_REQUEST}`, {
      method: "POST",
      body: payload,
    });
    return res;
  }

  static async fetchAllAuditRequests(): Promise<AuditRequest[]> {
    const token = Cookies.get("token");
    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }
    const res = await apiClient(
      `${API_ROUTES.AUDIT.FETCH_ALL_AUDIT_REQUESTS}`,
      { method: "GET", token }
    );
    return (res.auditRequests as AuditRequest[]) ?? [];
  }

  static async updateAuditRequestStatus(id: string, status: string) {
    const token = Cookies.get("token");
    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }
    const res = await apiClient(`${API_ROUTES.AUDIT.UPDATE_AUDIT_REQUEST(id)}`, {
      method: "PATCH",
      body: { status },
      token,
    });
    return res;
  }

  static async deleteAuditRequest(id: string) {
    const token = Cookies.get("token");
    if (!token) {
      throw new Error(MESSAGES.TOKEN.TOKEN_NOT_FOUND);
    }
    const res = await apiClient(`${API_ROUTES.AUDIT.DELETE_AUDIT_REQUEST(id)}`, {
      method: "DELETE",
      token,
    });
    return res;
  }
}
