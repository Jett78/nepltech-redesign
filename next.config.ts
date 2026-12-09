import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
        port: "",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "lacosmeticsnepal.s3.ap-south-1.amazonaws.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "nepaltechinnov.s3.ap-south-1.amazonaws.com",
        port: "",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/careers",
        destination: "/career",
        permanent: true,
      },
      {
        source: "/pricing",
        destination: "/authpricing",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/contact_us",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
