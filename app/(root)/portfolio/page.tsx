import React from "react";
import Works from "./works";
import Cta from "../home/cta";
import Testimonials from "../home/testimonials";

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
    default: `Portfolio , Recent Works`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Explore Nepal Tech Innovations’ portfolio showcasing successful web development, app design, and digital marketing projects delivered for clients across various industries.",
  openGraph: {
    description:
      "Explore Nepal Tech Innovations’ portfolio showcasing successful web development, app design, and digital marketing projects delivered for clients across various industries.",
    title: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/portfolio`,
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
    icon: "/logo/logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/portfolio`,
  },
};

const page = () => {
  return (
    <div className="lg:mt-32  mt-26 md:space-y-20 space-y-10">
      <div className="max-w-7xl xl:mx-auto mx-4">
        <div className="flex flex-col justify-center items-center">
          <h2 className="lg:text-4xl sm:text-3xl text-2xl font-bold text-center">
            Some of Our <span className="text-gradient ">Recent Work</span>
          </h2>
          <p className=" text-lighttext mt-2 text-center sm:text-base text-sm">
            Prices may vary depending on the scope of work and complexity of the
            project.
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
