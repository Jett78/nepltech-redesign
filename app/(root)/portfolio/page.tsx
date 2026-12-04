import React from "react";
import Works from "./works";
import Cta from "../home/cta";
import Testimonials from "../home/testimonials";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "https://nepaltechinnov.com/"
  ),

  keywords: [
    "Nepal Tech Innovations portfolio",
    "web development projects Nepal",
    "app development portfolio Nepal",
    "digital marketing projects Nepal",
    "our work Nepal",
    "client projects Kathmandu",
  ],

  title: {
    default: `Portfolio | Recent Works`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Explore Nepal Tech Innovations' portfolio showcasing successful web development, app design, and digital marketing projects delivered for clients across various industries.",
  openGraph: {
    description:
      "Explore Nepal Tech Innovations' portfolio showcasing successful web development, app design, and digital marketing projects delivered for clients across various industries.",
    title: `Portfolio | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/portfolio`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `Portfolio | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    description:
      "Explore our portfolio showcasing successful web development, app design, and digital marketing projects.",
    images: ["/logo/logo.png"],
  },
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/portfolio`,
  },
};

const page = () => {
  return (
    <div className="lg:mt-32  mt-26 md:space-y-20 space-y-10">
      <div className="max-w-7xl xl:mx-auto mx-4">
        <div className="pt-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
            <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
            Our Portfolio
          </span>
          <h1 className="mt-5 text-3xl font-extrabold text-[#0B2E5C] sm:text-4xl">
            Some of Our <span className="text-primarymain">Recent Work</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-lighttext">
            A selection of websites, brands and digital products we have
              designed and built for clients in Nepal and beyond.
          </p>
        </div>

        <Works />
      </div>
      <Testimonials />
      <Cta />
    </div>
  );
};

export default page;
