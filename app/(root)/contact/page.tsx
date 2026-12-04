import React from "react";
import ContactInfo from "./contact-info";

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

const page = () => {
  return (
    <div className="lg:mt-32  mt-26  max-w-7xl xl:mx-auto mx-4">
      <div className="pt-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
            <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
            Contact Us
          </span>
        <h1 className="mt-5 text-3xl font-extrabold text-[#0B2E5C] sm:text-4xl">
          Get in <span className="text-primarymain">Touch</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-lighttext">
          Have a project in mind or a question for our team? Send us a
              message and we will get back to you shortly.
        </p>
      </div>
      <div className="mt-12">
        <ContactInfo />
      </div>
    </div>
  );
};

export default page;
