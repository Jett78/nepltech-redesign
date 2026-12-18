import React from "react";
import CompanyStory from "./company-story";
import { getAboutPage } from "@/lib/about-page";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "https://nepaltechinnov.com/"
  ),

  keywords: [
    "about Nepal Tech Innovations",
    "IT company in Nepal",
    "tech company Kathmandu",
    "web development company Nepal",
    "software company Nepal",
    "our team Nepal",
    "company story Nepal",
  ],

  title: {
    default: `About Us`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Learn about Nepal Tech Innovations — a leading IT company in Nepal specializing in web development, app development, software solutions, and digital marketing services.",
  openGraph: {
    description:
      "Learn about Nepal Tech Innovations — a leading IT company in Nepal specializing in web development, app development, software solutions, and digital marketing services.",
    title: `About Us | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/about`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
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
    title: `About Us | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    description:
      "Learn about Nepal Tech Innovations — a leading IT company in Nepal specializing in web development, app development, software solutions, and digital marketing services.",
    images: ["/logo/logo.png"],
  },
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/about`,
  },
};

const page = async () => {
  const content = await getAboutPage();
  return (
    <div className="  mt-20 md:space-y-20 space-y-10">
      <CompanyStory content={content} />
    </div>
  );
};

export default page;
