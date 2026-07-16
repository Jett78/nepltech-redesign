import React from "react";
import Openings from "./openings";
import Cta from "../home/cta";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "https://nepaltechinnov.com/"
  ),

  keywords: [
    "careers Nepal Tech Innovations",
    "IT jobs Nepal",
    "web developer job Kathmandu",
    "digital marketing job Nepal",
    "software engineer job Nepal",
    "tech company careers Nepal",
    "hiring in Nepal",
  ],

  title: {
    default: `Join Us | Explore Career Opportunities`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Join the Nepal Tech Innovations team and be part of a creative, forward-thinking environment where you can grow your career in web development, software engineering, digital marketing, and design.",
  openGraph: {
    description:
      "Join the Nepal Tech Innovations team and be part of a creative, forward-thinking environment where you can grow your career in web development, software engineering, digital marketing, and design.",
    title: `Careers | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/career`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Careers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `Careers | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    description:
      "Join the Nepal Tech Innovations team. Grow your career in web development, software engineering, digital marketing, and design.",
    images: ["/logo/logo.png"],
  },
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/career`,
  },
};

const page = () => {
  return (
    <div className="lg:mt-32  mt-26">
      <Openings />
      <Cta />
    </div>
  );
};

export default page;
