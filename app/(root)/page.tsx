import React from "react";
import Homemain from "./home/page";
import { getSiteSetting } from "@/lib/site-setting";

/** Homepage meta title/description come from Dashboard → Company Profile. */
export async function generateMetadata() {
  const setting = await getSiteSetting();
  const title = setting.siteName;
  const description = setting.siteDescription;

  return {
    title: { absolute: title },
    description,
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
      title,
      description,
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
      title,
      description,
      images: ["/logo/logo.png"],
    },
    alternates: {
      canonical:
        process.env.NEXT_PUBLIC_SERVER_URL || "https://nepaltechinnov.com",
    },
  };
}

const page = () => {
  return (
    <div>
      <Homemain />
    </div>
  );
};

export default page;
