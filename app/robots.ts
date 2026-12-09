import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SERVER_URL ?? "https://nepaltechinnov.com";

  const privatePaths = [
    "/admin/",
    "/api/",
    "/dashboard/",
    "/auth/",
    "/forgot-password/",
    "/authpricing",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
      {
        // AI crawlers are welcome on the public pages so the business can
        // appear in AI search answers (ChatGPT, Claude, Gemini, Perplexity…).
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "anthropic-ai",
          "Claude-Web",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "Bytespider",
          "Meta-ExternalAgent",
          "PerplexityBot",
          "cohere-ai",
        ],
        allow: "/",
        disallow: privatePaths,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
