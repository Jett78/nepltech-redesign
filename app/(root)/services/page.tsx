import React from "react";
import { Icon } from "@iconify/react";
import Cta from "../home/cta";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "https://nepaltechinnov.com/"
  ),

  keywords: [
    "IT services Nepal",
    "web development services Nepal",
    "app development services",
    "digital marketing services Nepal",
    "software development services",
    "Nepal Tech Innovations services",
  ],

  title: {
    default: `Our Services`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Explore the services offered by Nepal Tech Innovations — web development, mobile app development, digital marketing and graphic design for businesses in Nepal and beyond.",
  openGraph: {
    description:
      "Explore the services offered by Nepal Tech Innovations — web development, mobile app development, digital marketing and graphic design.",
    title: `Our Services | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/services`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `Our Services | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    description:
      "Web development, mobile app development, digital marketing and graphic design services from Nepal Tech Innovations.",
    images: ["/logo/logo.png"],
  },
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/services`,
  },
};

// Static for now — the same services shown on the homepage. The dashboard
// Services module is ready for when this page goes dynamic.
const services = [
  {
    title: "Web Development",
    description:
      "We offer a wide range of web development services, including website design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs.",
    icon: "streamline-plump:web",
    color: "#2ec6ec85",
  },
  {
    title: "Mobile App Development",
    description:
      "We offer mobile app development services, including app design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs.",
    icon: "radix-icons:mobile",
    color: "#88f02d8d",
  },
  {
    title: "Digital Marketing",
    description:
      "We offer digital marketing services, including SEO, PPC, social media marketing, and content creation. Our team of experienced marketers is dedicated to providing high-quality work that meets your needs.",
    icon: "fluent-mdl2:market",
    color: "#ee2ef58a",
  },
  {
    title: "Graphic Design",
    description:
      "Elevate your brand with our graphic design service, delivering captivating visuals that leave a lasting impression on your audience. From stunning logos and eye-catching social media graphics to professional marketing materials.",
    icon: "iconoir:design-nib",
    color: "#f5c918e2",
  },
];

const page = () => {
  return (
    <main className="mt-32">
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Page header */}
        <div className="pt-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
            <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
            What We Do
          </span>
          <h1 className="mt-5 text-3xl font-extrabold text-gray-800 sm:text-4xl">
            Our <span className="text-primarymain">Services</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-lighttext">
            We are a purpose-driven company offering cost-effective marketing
            tools for ambitious individuals and teams.
          </p>
          <span className="mx-auto mt-6 flex w-fit gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
            <span className="h-1.5 w-5 rounded-full bg-primarymain" />
          </span>
        </div>

        {/* Services — alternating showcase rows */}
        <div className="my-16 space-y-8">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`group relative grid overflow-hidden rounded-[2rem] border border-secondarymain/15 bg-white transition duration-300 hover:border-secondarymain/40 md:grid-cols-[280px_1fr] ${
                index % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              {/* Colored icon panel */}
              <div
                className="relative grid min-h-44 place-items-center overflow-hidden [direction:ltr] md:min-h-56"
                style={{ backgroundColor: service.color }}
              >
                <span className="pointer-events-none absolute -bottom-7 -right-1 select-none text-[7rem] font-extrabold leading-none text-white/25">
                  0{index + 1}
                </span>
                <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white/20 text-white ring-1 ring-white/40 backdrop-blur-sm transition duration-300 group-hover:scale-110">
                  <Icon icon={service.icon} width="38" height="38" />
                </span>
              </div>

              {/* Content */}
              <div className="relative flex flex-col justify-center p-7 [direction:ltr] sm:p-10">
                <span
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{
                    background: `linear-gradient(90deg, ${service.color}, #164B9F)`,
                  }}
                />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
                  Service 0{index + 1}
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-800">
                  {service.title}
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-[1.85] text-lighttext">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Cta />
    </main>
  );
};

export default page;
