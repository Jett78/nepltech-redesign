const BASE_URL =
  process.env.NEXT_PUBLIC_SERVER_API || "http://localhost:3005/v1";
const withBase = (path: string) => `${BASE_URL}${path}`;

export const API_ROUTES = {
  USER: {
    USER_DETAILS: withBase("/auth/user-details"),
  },
  USERS: {
    LIST: withBase("/users"),
    CREATE: withBase("/users"),
    UPDATE: withBase("/users"),
    DELETE: withBase("/users"),
  },
  AUTH: {
    SUPERADMIN_LOGIN: withBase("/auth/login"),
    SEND_FORGOT_PASSWORD_LINK: withBase("/auth/forget-password-email-otp"),
    CHANGE_PASSWORD: withBase("/auth/reset-password"),
    VERIFY_FORGOT_PASSWORD_OTP: withBase("/auth/verify-forgot-password-otp"),
  },

  BLOG: {
    CREATE_BLOG: withBase("/blog/create-blog"),
    FETCH_ALL_BLOG: withBase("/blog/fetch-all-blogs"),
    FETCH_BLOG_BY_SLUG: withBase("/blog/fetch-blog-by-slug"),
    UPDATE_BLOG_BY_ID: withBase("/blog/update-blog"),
    DELETE_BLOG: withBase("/blog/delete-blog"),
  },

  PORTFOLIO: {
    CREATE_PORTFOLIO: withBase("/portfolio/create-portfolio"),
    FETCH_ALL_PORTFOLIO: withBase("/portfolio/fetch-all-portfolio"),
    FETCH_ALL_PORTFOLIO_CATEGORY: withBase(
      "/portfolio/fetch-all-portfolio-category"
    ),
    FETCH_PORTFOLIO_BY_CATEGORY: withBase(
      "/portfolio/fetch-portfolio-by-category"
    ),
    FETCH_PORTFOLIO_BY_ID: withBase("/portfolio/fetch-portfolio-by-id"),
    UPDATE_PORTFOLIO_BY_ID: withBase("/portfolio/update-portfolio"),
    DELETE_PORTFOLIO: withBase("/portfolio/delete-portfolio"),
  },

  DEMO_SITES: {
    CREATE_DEMO_SITE: withBase("/demo-sites/create-demo-site"),
    FETCH_ALL_DEMO_SITES: withBase("/demo-sites/fetch-all-demo-sites"),
    FETCH_ALL_DEMO_SITE_CATEGORY: withBase(
      "/demo-sites/fetch-all-demo-site-category"
    ),
    FETCH_DEMO_SITE_BY_CATEGORY: withBase(
      "/demo-sites/fetch-demo-site-by-category"
    ),
    FETCH_DEMO_SITE_BY_ID: withBase("/demo-sites/fetch-demo-site-by-id"),
    UPDATE_DEMO_SITE_BY_ID: withBase("/demo-sites/update-demo-site"),
    DELETE_DEMO_SITE: withBase("/demo-sites/delete-demo-site"),
  },

  SERVICE: {
    CREATE_SERVICE: withBase("/services/create-service"),
    FETCH_ALL_SERVICES: withBase("/services/fetch-all-services"),
    FETCH_SERVICE_BY_ID: withBase("/services/fetch-service-by-id"),
    UPDATE_SERVICE_BY_ID: withBase("/services/update-service"),
    DELETE_SERVICE: withBase("/services/delete-service"),
  },

  BRAND: {
    CREATE_BRAND: withBase("/brand/create-brand"),
    FETCH_ALL_BRAND: withBase("/brand/fetch-all-brand"),
    FETCH_BRAND_BY_ID: withBase("/brand/fetch-brand-by-id"),
    UPDATE_BRAND_BY_ID: withBase("/brand/update-brand"),
    DELETE_BRAND: withBase("/brand/delete-brand"),
  },

  PRICING: {
    CREATE_PACKAGE: withBase("/pricing/create-package"),
    FETCH_ALL_PACKAGE: withBase("/pricing/fetch-all-packages"),
    FETCH_PACKAGE_BY_ID: withBase("/pricing/fetch-package-by-id"),
    UPDATE_PACKAGE_BY_ID: withBase("/pricing/update-package"),
    DELETE_PACKAGE: withBase("/pricing/delete-package"),
  },

  CAREER: {
    CREATE_CAREER: withBase("/career/create-career"),
    APPLY_JOB: withBase("/career/apply"),
    FETCH_ALL_CAREER: withBase("/career/fetch-all-careers"),
    FETCH_CAREER_BY_ID: withBase("/career/fetch-career-by-id"),
    FETCH_UNREAD_COUNT: withBase("/career/unread-count"),
    FETCH_READ_COUNT: withBase("/career/mark-read"),
    UPDATE_CAREER_BY_ID: withBase("/career/update-career"),
    DELETE_CAREER: withBase("/career/delete-career"),
  },

  COURSE: {
    CREATE_COURSE: withBase("/course/create-course"),
    CREATE_INQUIRY: withBase("/course/course-inquiry"),
    APPLY_COURSE: withBase("/course/apply-course"),
    FETCH_ALL_COURSE: withBase("/course/fetch-all-courses"),
    FETCH_ALL_COURSE_INQUIRY: withBase("/course/fetch-all-inquiries"),
    FETCH_ALL_STUDENT: withBase("/course/fetch-all-students"),
    FETCH_UNREAD_COUNT: withBase("/course/unread-count"),
    FETCH_READ_COUNT: withBase("/course/mark-read"),
    FETCH_UNREAD_INQUIRY_COUNT: withBase("/course/unread-count-inquiry"),
    FETCH_READ_INQUIRY_COUNT: withBase("/course/mark-read-inquiry"),
    FETCH_COURSE_BY_ID: withBase("/course/fetch-course-by-id"),
    FETCH_COURSE_BY_SLUG: withBase("/course/fetch-course-by-slug"),
    UPDATE_COURSE_BY_ID: withBase("/course/update-course"),
    DELETE_COURSE: withBase("/course/delete-course"),
    DELETE_STUDENT: withBase("/course/delete-student"),
    DELETE_INQUIRY: withBase("/course/delete-inquiry"),
  },

  TESTIMONIAL: {
    CREATE_TESTIMONIAL: withBase("/testimonial/create-testimonial"),
    FETCH_ALL_TESTIMONIAL: withBase("/testimonial/fetch-all-testimonial"),
    FETCH_TESTIMONIAL_BY_ID: withBase("/testimonial/fetch-testimonial-by-id"),
    UPDATE_TESTIMONIAL_BY_ID: withBase("/testimonial/update-testimonial"),
    DELETE_TESTIMONIAL: withBase("/testimonial/delete-testimonial"),
  },
  TUTOR: {
    CREATE_TUTOR: withBase("/tutor/create-tutor"),
    FETCH_ALL_TUTOR: withBase("/tutor/fetch-all-tutor"),
    FETCH_TUTOR_BY_ID: withBase("/tutor/fetch-tutor-by-id"),
    UPDATE_TUTOR_BY_ID: withBase("/tutor/update-tutor"),
    DELETE_TUTOR: withBase("/tutor/delete-tutor"),
  },
  CONTACT: {
    CREATE_CONTACT: withBase("/contact/add-contact"),
    FETCH_ALL_CONTACT: withBase("/contact/fetch-all-contact"),
    FETCH_UNREAD_COUNT: withBase("/contact/unread-count"),
    FETCH_READ_COUNT: withBase("/contact/mark-read"),
    DELETE_CONTACT: withBase("/contact/delete-contact"),
  },
  ANALYTICS: {
    FETCH_COUNT_VALUES: withBase("/analytics/fetch-count-values"),
    FETCH_ANALYTICS: withBase("/analytics/fetch-analytics"),
    RECORD_VIEW: withBase("/analytics/record-view"),
  },
  LOGS: withBase("/logs"),
  ANALYTICS_EXTRA: {
  },

  SITE_SETTING: {
    FETCH_SITE_SETTING: withBase("/site-setting/fetch-site-setting"),
    CREATE_OR_UPDATE_SETTING: withBase("/site-setting/create-or-update-setting"),
  },

  PRICING_ACCESS: {
    FETCH_PRICING_ACCESS: withBase("/pricing-access/fetch-pricing-access"),
    CREATE_OR_UPDATE_PRICING_ACCESS: withBase(
      "/pricing-access/create-or-update-pricing-access"
    ),
    VERIFY_PRICING_ACCESS: withBase("/pricing-access/verify-pricing-access"),
  },

  ABOUT_PAGE: {
    FETCH_ABOUT_PAGE: withBase("/about-page/fetch-about-page"),
    CREATE_OR_UPDATE_ABOUT_PAGE: withBase(
      "/about-page/create-or-update-about-page"
    ),
  },
  AUDIT: {
    RUN_AUDIT: withBase("/audit-requests/run-audit"),
    RUN_PAGESPEED: withBase("/audit-requests/run-pagespeed"),
    CREATE_AUDIT_REQUEST: withBase("/audit-requests/create-audit-request"),
    FETCH_ALL_AUDIT_REQUESTS: withBase(
      "/audit-requests/fetch-all-audit-requests"
    ),
    UPDATE_AUDIT_REQUEST: (id: string) =>
      withBase(`/audit-requests/update-audit-request/${id}`),
    DELETE_AUDIT_REQUEST: (id: string) =>
      withBase(`/audit-requests/delete-audit-request/${id}`),
  },

  S3: {
    S3_UPLOAD: withBase("/upload"),
  },
};
