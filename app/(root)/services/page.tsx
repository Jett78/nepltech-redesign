import React from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Cta from "../home/cta";
import { serviceService } from "@/services/service-service";
import { ServiceItem, SubService } from "@/types/service";
import { getSiteSetting } from "@/lib/site-setting";
import { whatsappHref } from "@/constants/site-defaults";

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

interface ServiceView {
  title: string;
  description?: string;
  coverImage?: string;
  icon: string;
  color: string;
  subServices: SubService[];
}

// Fallback used until services are added from the dashboard — the same
// services shown on the homepage, with the sub-services under each one.
const FALLBACK_SERVICES: ServiceView[] = [
  {
    title: "Web Development",
    description:
      "We offer a wide range of web development services, including website design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs.",
    icon: "streamline-plump:web",
    color: "#2ec6ec85",
    subServices: [
      {
        name: "Business Website",
        description:
          "Company websites and landing pages that present your brand professionally and turn visitors into enquiries.",
      },
      {
        name: "E-commerce Development",
        description:
          "Online stores with product catalogues, Khalti and eSewa payments, and easy order management.",
      },
      {
        name: "Custom Web Applications",
        description:
          "Web apps, portals and dashboards built around how your business actually works.",
      },
      {
        name: "CMS Websites",
        description:
          "Easy-to-manage websites on WordPress or a custom CMS, so your team can update content anytime.",
      },
      {
        name: "Website Redesign",
        description:
          "A modern refresh of your existing website — faster, cleaner and mobile-friendly.",
      },
      {
        name: "Maintenance & Support",
        description:
          "Updates, backups, security checks and small changes handled for you every month.",
      },
    ],
  },
  {
    title: "Mobile App Development",
    description:
      "We offer mobile app development services, including app design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs.",
    icon: "radix-icons:mobile",
    color: "#88f02d8d",
    subServices: [
      {
        name: "Android App Development",
        description:
          "Native Android apps built for performance and a smooth user experience.",
      },
      {
        name: "iOS App Development",
        description: "iPhone and iPad apps designed to App Store standards.",
      },
      {
        name: "Cross-Platform Apps",
        description:
          "One codebase for Android and iOS with Flutter or React Native — faster and cost-effective.",
      },
      {
        name: "App UI/UX Design",
        description: "Clean, intuitive app interfaces your users will love.",
      },
      {
        name: "Store Publishing",
        description:
          "We prepare and publish your app on Google Play and the App Store.",
      },
      {
        name: "App Maintenance & Updates",
        description: "Bug fixes, OS updates and new features after launch.",
      },
    ],
  },
  {
    title: "Digital Marketing",
    description:
      "We offer digital marketing services, including SEO, PPC, social media marketing, and content creation. Our team of experienced marketers is dedicated to providing high-quality work that meets your needs.",
    icon: "fluent-mdl2:market",
    color: "#ee2ef58a",
    subServices: [
      {
        name: "SEO",
        description:
          "Rank higher on Google with technical fixes, keyword research and on-page optimisation.",
      },
      {
        name: "Local SEO & Google Business Profile",
        description:
          "Get found by nearby customers on Google Search and Maps.",
      },
      {
        name: "Social Media Marketing",
        description:
          "Content and campaigns that grow your audience on Facebook, Instagram and TikTok.",
      },
      {
        name: "Meta Ads",
        description:
          "Facebook and Instagram ad campaigns targeted to bring enquiries and sales.",
      },
      {
        name: "Google Ads / PPC",
        description: "Search and display ads that reach customers ready to buy.",
      },
      {
        name: "Content Writing & Marketing",
        description: "Blogs, website copy and captions written to sell and to rank.",
      },
    ],
  },
  {
    title: "Graphic Design",
    description:
      "Elevate your brand with our graphic design service, delivering captivating visuals that leave a lasting impression on your audience. From stunning logos and eye-catching social media graphics to professional marketing materials.",
    icon: "iconoir:design-nib",
    color: "#f5c918e2",
    subServices: [
      {
        name: "Logo & Brand Identity",
        description:
          "Logos, colour palettes and brand guidelines that make your business look established.",
      },
      {
        name: "Social Media Creatives",
        description:
          "Posts, carousels and banners designed for your brand every week.",
      },
      {
        name: "Marketing Materials",
        description:
          "Brochures, flyers and print designs that carry your brand consistently.",
      },
      {
        name: "Packaging Design",
        description: "Product packaging that stands out on the shelf.",
      },
      {
        name: "UI/UX Design",
        description: "Website and app interfaces designed around your users.",
      },
    ],
  },
];

const ICON_BY_KEYWORD: { match: string[]; icon: string; color: string }[] = [
  { match: ["web"], icon: "streamline-plump:web", color: "#2ec6ec85" },
  {
    match: ["mobile", "app"],
    icon: "radix-icons:mobile",
    color: "#88f02d8d",
  },
  {
    match: ["market", "seo", "digital"],
    icon: "fluent-mdl2:market",
    color: "#ee2ef58a",
  },
  {
    match: ["design", "graphic", "brand"],
    icon: "iconoir:design-nib",
    color: "#f5c918e2",
  },
];

function toView(service: ServiceItem): ServiceView {
  const title = service.title.toLowerCase();
  const found = ICON_BY_KEYWORD.find((entry) =>
    entry.match.some((keyword) => title.includes(keyword))
  );
  return {
    title: service.title,
    description: service.description,
    coverImage: service.coverImage,
    icon: found?.icon ?? "mdi:briefcase-outline",
    color: found?.color ?? "#164b9f59",
    subServices: Array.isArray(service.subServices)
      ? service.subServices.filter((s) => s?.name)
      : [],
  };
}

async function getServices(): Promise<ServiceView[]> {
  try {
    const services = await serviceService.fetchAllServices();
    if (services && services.length > 0) {
      return services.map(toView);
    }
  } catch {
    // API unavailable — fall through to the built-in list.
  }
  return FALLBACK_SERVICES;
}

const page = async () => {
  const services = await getServices();
  const setting = await getSiteSetting();

  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: {
          "@type": "Organization",
          name: "Nepal Tech Innovations",
        },
        hasOfferCatalog: service.subServices.length
          ? {
              "@type": "OfferCatalog",
              name: service.title,
              itemListElement: service.subServices.map((sub) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: sub.name,
                  description: sub.description,
                },
              })),
            }
          : undefined,
      },
    })),
  };

  return (
    <main className="mt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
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

        {/* Services — alternating showcase rows with their sub-services */}
        <div className="my-16 space-y-8">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`group relative grid overflow-hidden rounded-[2rem] border border-secondarymain/15 bg-white transition duration-300 hover:border-secondarymain/40 md:grid-cols-[280px_1fr] ${
                index % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              {/* Colored icon panel / cover image */}
              <div
                className="relative grid min-h-44 place-items-center overflow-hidden [direction:ltr] md:min-h-56"
                style={
                  service.coverImage
                    ? undefined
                    : { backgroundColor: service.color }
                }
              >
                {service.coverImage ? (
                  <Image
                    src={service.coverImage}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <>
                    <span className="pointer-events-none absolute -bottom-7 -right-1 select-none text-[7rem] font-extrabold leading-none text-white/25">
                      0{index + 1}
                    </span>
                    <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white/20 text-white ring-1 ring-white/40 backdrop-blur-sm transition duration-300 group-hover:scale-110">
                      <Icon icon={service.icon} width="38" height="38" />
                    </span>
                  </>
                )}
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

                {service.subServices.length > 0 && (
                  <div className="mt-7 grid gap-x-8 gap-y-4 border-t border-zinc-100 pt-6 sm:grid-cols-2">
                    {service.subServices.map((sub) => (
                      <div key={sub.name} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-secondarymain/10 text-secondarymain">
                          <Icon icon="mdi:check" width="14" height="14" />
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800">
                            {sub.name}
                          </h3>
                          {sub.description && (
                            <p className="mt-0.5 text-[13px] leading-relaxed text-lighttext">
                              {sub.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <a
                  href={whatsappHref(
                    setting.whatsappNumber,
                    `Hello, I am interested in your ${service.title} service. Please share a quote.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
                >
                  <Icon icon="logos:whatsapp-icon" width="18" height="18" />
                  Get a Quote
                </a>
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
