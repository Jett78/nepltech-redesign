const BASE_URL =
  process.env.NEXT_PUBLIC_SERVER_API || "https://api.lacosmeticsnepal.com/v1";
const withBase = (path: string) => `${BASE_URL}${path}`;
export const API_ROUTES = {
  S3: {
    S3_UPLOAD: withBase("/upload"),
  },
};
