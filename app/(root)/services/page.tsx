import Image from "next/image";
import React from "react";
import { MESSAGES } from "@/constants/messages";
import NoData from "@/app/dashboard/no-data";
import { serviceService } from "@/services/service-service";
import { ServiceItem } from "@/types/service";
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
    "Explore the services offered by Nepal Tech Innovations — web development, app development, digital marketing and software solutions for businesses in Nepal and beyond.",
  openGraph: {
    description:
      "Explore the services offered by Nepal Tech Innovations — web development, app development, digital marketing and software solutions.",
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
      "Web development, app development, digital marketing and software services from Nepal Tech Innovations.",
    images: ["/logo/logo.png"],
  },
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/services`,
  },
};

const page = async () => {
  let services: ServiceItem[] = [];

  try {
    services = await serviceService.fetchAllServices();
  } catch (error) {
    console.error(MESSAGES.SERVICES.ERROR, error);
    services = [];
  }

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
            From websites and apps to digital marketing — everything your
            business needs to grow online, under one roof.
          </p>
        </div>

        {services.length === 0 ? (
          <div className="my-16">
            <NoData />
          </div>
        ) : (
          <div className="my-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white transition-colors duration-300 hover:border-secondarymain/50"
              >
                {service.coverImage && (
                  <figure className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={service.coverImage}
                      alt={service.title}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </figure>
                )}
                <div className="p-6">
                  <h2 className="text-lg font-bold text-gray-800">
                    {service.title}
                  </h2>
                  {service.description && (
                    <p className="mt-2 text-sm leading-relaxed text-lighttext">
                      {service.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <Cta />
    </main>
  );
};

export default page;
