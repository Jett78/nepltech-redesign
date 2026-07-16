import React from "react";
import Homemain from "./home/page";

export const metadata = {
  title: "Nepal Tech Innovations | IT Company in Nepal",
  description:
    "Nepal Tech Innovations is a leading IT company in Nepal offering web development, app development, software solutions, digital marketing, and graphic design services in Kathmandu.",
  keywords: [
    "Nepal Tech Innovations",
    "IT company in Nepal",
    "web development Nepal",
    "app development Nepal",
    "software company Kathmandu",
    "digital marketing Nepal",
    "best tech company Nepal",
  ],
  openGraph: {
    title: "Nepal Tech Innovations | IT Company in Nepal",
    description:
      "Nepal Tech Innovations is a leading IT company in Nepal offering web development, app development, software solutions, digital marketing, and graphic design services in Kathmandu.",
    url: process.env.NEXT_PUBLIC_SERVER_URL || "https://nepaltechinnov.com",
    site_name: "Nepal Tech Innovations",
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Nepal Tech Innovations | IT Company in Nepal",
    description:
      "Nepal Tech Innovations is a leading IT company in Nepal offering web development, app development, software solutions, digital marketing, and graphic design services in Kathmandu.",
    images: ["/logo/logo.png"],
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SERVER_URL || "https://nepaltechinnov.com",
  },
};

const page = () => {
  return (
    <div>
      <Homemain />
    </div>
  );
};

export default page;
