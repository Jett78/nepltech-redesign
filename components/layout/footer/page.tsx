import { navbarNavData } from "@/constants";
import { getSiteSetting } from "@/lib/site-setting";
import {
  mapEmbedSrc,
  splitCommaList,
  telHref,
  whatsappHref,
} from "@/constants/site-defaults";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import MapFacade from "@/components/ui/map-facade";

const Footer = async () => {
  const setting = await getSiteSetting();
  const currentYear = new Date().getFullYear();

  const connectdata = [
    {
      name: "Facebook",
      path: setting.facebookUrl ?? "",
      icon: <Icon icon="logos:facebook" width="24" height="24" />,
    },
    {
      name: "Instagram",
      path: setting.instagramUrl ?? "",
      icon: <Icon icon="skill-icons:instagram" width="24" height="24" />,
    },
    {
      name: "TikTok",
      path: setting.tiktokUrl ?? "",
      icon: <Icon icon="logos:tiktok-icon" width="24" height="24" />,
    },
    {
      name: "LinkedIn",
      path: setting.linkedinUrl ?? "",
      icon: <Icon icon="logos:linkedin-icon" width="24" height="24" />,
    },
    {
      name: "X",
      path: setting.twitterUrl ?? "",
      icon: <Icon icon="simple-icons:x" width="22" height="22" />,
    },
    {
      name: "Whatsapp",
      path: whatsappHref(setting.whatsappNumber),
      icon: <Icon icon="logos:whatsapp-icon" width="24" height="24" />,
    },
  ].filter((item) => item.path && item.path.trim() !== "");
  return (
    <footer className="relative border-t border-zinc-200 bg-white text-gray-800">
      <div className="mx-auto w-full max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <section className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="theme-logo-chip inline-block rounded-2xl border border-zinc-100 bg-zinc-50 p-3">
              <Image
                src={setting.footerLogoUrl || setting.logoUrl || "/logo/logo.png"}
                width={100}
                height={100}
                alt="logo"
              />
            </Link>

            <p className="my-6 max-w-sm text-sm leading-[1.8] text-zinc-500">
              {setting.siteDescription}
            </p>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
              Follow Us
            </p>
            <div className="flex gap-2.5">
              {connectdata.map((item, index) => (
                <Link
                  key={index}
                  href={item.path}
                  target="_blank"
                  aria-label={item.name}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-200 bg-white transition hover:scale-105 hover:border-zinc-300 hover:bg-zinc-50"
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-[0.10em] text-gray-800">
              Quick Links
            </h2>
            <span className="mt-3 flex gap-1">
              <span className="h-1 w-8 rounded-full bg-primarymain" />
              <span className="h-1 w-3 rounded-full bg-zinc-300" />
            </span>
            <div className="mt-6 space-y-3.5">
              {navbarNavData.map((item, index) => (
                <div key={index}>
                  <Link
                    href={item.path}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition hover:text-gray-800"
                  >
                    <Icon
                      icon="mdi:chevron-right"
                      width="16"
                      height="16"
                      className="text-primarymain transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                    {item.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.10em] text-gray-800">
              Get in Touch
            </h2>
            <span className="mt-3 flex gap-1">
              <span className="h-1 w-8 rounded-full bg-primarymain" />
              <span className="h-1 w-3 rounded-full bg-zinc-300" />
            </span>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-secondarymain/10 text-secondarymain">
                  <Icon icon="fluent:call-48-regular" width="20" height="20" />
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Call us</p>
                  {splitCommaList(setting.phoneNumber).map((phone) => (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="block text-sm font-semibold text-gray-800 hover:text-primarymain"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-secondarymain/10 text-secondarymain">
                  <Icon icon="mdi-light:email" width="20" height="20" />
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Email us</p>
                  {splitCommaList(setting.contactEmail).map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block text-sm font-semibold text-gray-800 hover:text-primarymain"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-secondarymain/10 text-secondarymain">
                  <Icon icon="humbleicons:location" width="20" height="20" />
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Visit us</p>
                  <span className="text-sm font-semibold text-gray-800">
                    {setting.address}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-zinc-200 bg-[#F4F8FE] p-5 dark:bg-zinc-900">
              <p className="text-sm font-semibold text-gray-800">
                Have a project in mind?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                Let&apos;s build something great together.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-primarymain to-[#A5121D] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:from-secondarymain hover:to-[#0B2E5C]"
              >
                Let&apos;s Talk
                <Icon icon="mdi:arrow-right" width="16" height="16" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.10em] text-gray-800">
              Find Us Here
            </h2>
            <span className="mt-3 flex gap-1">
              <span className="h-1 w-8 rounded-full bg-primarymain" />
              <span className="h-1 w-3 rounded-full bg-zinc-300" />
            </span>
            <MapFacade
              title="Nepal Tech Innovations location map"
              src={mapEmbedSrc(setting.googleMap)}
              address={setting.address}
              className="mt-6 h-64 w-full rounded-2xl border border-zinc-200 lg:h-[calc(100%-3.5rem)] lg:min-h-64"
            />
          </div>
        </section>
      </div>

      <div className="border-t border-zinc-200">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-5 sm:px-6 md:justify-between lg:px-8">
          <p className="text-center text-xs text-zinc-500">
            Copyright © {currentYear} Nepaltech. All rights reserved.
          </p>
          <div className="flex gap-8">
            {companydata.map((item, index) => (
              <div key={index}>
                <Link
                  href={item.path}
                  className="text-xs text-zinc-500 transition duration-200 hover:text-gray-800"
                >
                  {item.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
const companydata = [
  {
    name: "Terms of Service",
    path: "/terms-of-service",
  },
  {
    name: "Privacy Policy",
    path: "/privacy-policy",
  },
];
