import React from "react";
import ContactInfo from "./contact-info";
import { getAboutPage } from "@/lib/about-page";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "https://nepaltechinnov.com/"
  ),

  keywords: [
    "contact Nepal Tech Innovations",
    "IT company contact Nepal",
    "web development inquiry Nepal",
    "get in touch Kathmandu",
    "tech company contact Nepal",
    "project quote Nepal",
  ],

  title: {
    default: `Contact Us | Get in Touch`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Get in touch with Nepal Tech Innovations today. Let's discuss your next project and see how our expert team can help you build and grow your digital presence.",
  openGraph: {
    description:
      "Get in touch with Nepal Tech Innovations today. Let's discuss your next project and see how our expert team can help you build and grow your digital presence.",
    title: `Contact Us | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/contact`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Contact",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `Contact Us | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    description:
      "Get in touch with Nepal Tech Innovations today. Let's discuss your next project.",
    images: ["/logo/logo.png"],
  },
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/contact`,
  },
};

const page = async () => {
  const content = await getAboutPage();
  return (
    <div className="lg:mt-32  mt-26  max-w-7xl xl:mx-auto mx-4">
      <div className="mt-12">
        <ContactInfo content={content} />
      </div>
    </div>
  );
};

export default page;
