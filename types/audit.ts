export interface AuditCheck {
  key: string;
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
}

export interface AuditResult {
  url: string;
  score: number;
  responseMs: number;
  checks: AuditCheck[];
}

export interface AuditRequest {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  websiteUrl: string;
  score?: number | null;
  checks?: AuditCheck[] | null;
  status: "NEW" | "CONTACTED" | "DONE";
  createdAt: string;
  updatedAt: string;
}
