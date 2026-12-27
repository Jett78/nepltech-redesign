export interface CountValue {
  inbox: number;
  unreadInbox?: number;
  portfolio: number;
  brand: number;
  career: number;
  blog?: number;
  service?: number;
  testimonial?: number;
  demoSite?: number;
  auditRequests?: number;
  newAuditRequests?: number;
  applicants?: number;
  courses?: number;
  users?: number;
  totalViews?: number;
  viewsToday?: number;
  viewsLast7Days?: { name: string; views: number }[];
  recentInbox?: {
    id: string;
    name: string;
    email: string;
    isRead: boolean;
    createdAt: string;
  }[];
  recentAuditRequests?: {
    id: string;
    name: string;
    websiteUrl: string;
    score: number | null;
    status: string;
    createdAt: string;
  }[];
  topPages?: { path: string; views: number }[];
}

export interface Analytics {
  country: string;
  _count: {
    country: number;
  };
}
