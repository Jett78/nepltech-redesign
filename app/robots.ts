import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // allow: "/",
      // disallow: ["/admin/", "/api/", "/dashboard/",],
      disallow: "/",
    },
    sitemap: "https://nepaltechinnov.com/sitemap.xml",
  };
}
