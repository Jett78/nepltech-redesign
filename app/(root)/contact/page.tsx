import React from "react";
import ContactInfo from "./contact-info";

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
    default: `Contact Us | Get in Touch`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Get in touch with Nepal Tech Innovations today. Let’s discuss your next project and see how our expert team can help you build and grow your digital presence.",
  openGraph: {
    description:
      "Get in touch with Nepal Tech Innovations today. Let’s discuss your next project and see how our expert team can help you build and grow your digital presence.",
    title: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/contact`,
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
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/contact`,
  },
};

const page = () => {
  return (
    <div className="lg:mt-32  mt-20  max-w-7xl xl:mx-auto mx-4">
      <ContactInfo />
    </div>
  );
};

export default page;
