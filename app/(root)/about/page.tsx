import React from "react";
import CompanyStory from "./company-story";
import Cta from "../home/cta";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "http://nepaltechinnov.com/"
  ),

  keywords: [
    "nepal tech",
    "nepaltech innov",
    "nepal tech innovations",
    "best",
    "leading IT Company",
    "best tech company",
    "It Company in Nepal",
    "best web development company",
  ],

  title: {
    default: `About Us`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description: `${process.env.NEXT_PUBLIC_APP_DESCRIPTION}`,
  openGraph: {
    description: `${process.env.NEXT_PUBLIC_APP_DESCRIPTION}`,
    title: `${process.env.NEXT_PUBLIC_APP_NAME}`,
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
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/about`,
  },
};

const page = () => {
  return (
    <div className="lg:mt-32  mt-26 md:space-y-20 space-y-10">
      <CompanyStory />
      <Cta />
    </div>
  );
};

export default page;
