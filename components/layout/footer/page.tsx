import { navdata } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#0B2E5C] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/">
              <Image
                src="/logo/footerlogo.png"
                width={100}
                height={100}
                alt="logo"
              />
            </Link>

            <p className="my-5 max-w-sm text-sm leading-[1.8] text-white/75">
              Driven by innovation, we merge design and technology to build
              seamless, scalable, and impactful digital products for the
              modern world
            </p>

            <div className="flex gap-2">
              {connectdata.map((item, index) => (
                <Link
                  key={index}
                  href={item.path}
                  target="_blank"
                  aria-label={item.name}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/85 transition hover:bg-primarymain hover:text-white"
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-base font-semibold text-white">Quick Links</h2>
            <div className="mt-5 space-y-3">
              {navdata.map((item, index) => (
                <div key={index}>
                  <Link
                    href={item.path}
                    className="text-sm text-white/75 transition hover:text-white"
                  >
                    {item.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-base font-semibold text-white">Contact Us</h2>
            <div className="mt-5 space-y-3.5 text-sm text-white/75">
              <div className="flex items-center gap-2.5">
                <Icon icon="fluent:call-48-regular" width="20" height="20" className="flex-none text-white" />
                <a href="tel:015922332" className="hover:text-white">
                  01-5922332
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Icon icon="mdi-light:email" width="20" height="20" className="flex-none text-white" />
                <a href="mailto:info@nepaltechinnov.com" className="hover:text-white">
                  info@nepaltechinnov.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Icon icon="humbleicons:location" width="20" height="20" className="flex-none text-white" />
                <span>Khumaltar, Lalitpur</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <iframe
              name="google-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4958153073253!2d85.3151778753565!3d27.67106667620333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb17000477c865%3A0xc8d8ea8f33bee317!2sNepal%20Tech%20Innovations%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1762856675835!5m2!1sen!2snp"
              loading="lazy"
              className="h-56 w-full rounded-xl lg:h-full lg:min-h-56"
            ></iframe>
          </div>
        </section>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-5 sm:px-6 md:justify-between lg:px-8">
          <p className="text-center text-xs text-white/65">
            Copyright © {currentYear} Nepaltech. All rights reserved.
          </p>
          <div className="flex gap-8">
            {companydata.map((item, index) => (
              <div key={index}>
                <Link
                  href={item.path}
                  className="text-xs text-white/65 transition hover:text-white"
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
const connectdata = [
  {
    name: "Facebook",
    path: "https://www.facebook.com/nepaltechinnov/ ",
    icon: <Icon icon="simple-icons:facebook" width="20" height="20" />,
  },
  {
    name: "Instagram",
    path: "https://www.instagram.com/nepaltechinnov ",

    icon: <Icon icon="iconoir:instagram" width="20" height="20" />,
  },
  {
    name: "LinkedIn",
    path: "https://www.linkedin.com/company/100920011 ",

    icon: <Icon icon="circum:linkedin" width="20" height="20" />,
  },
  {
    name: "Whatsapp",
    path: "https://wa.me/9703808520",

    icon: <Icon icon="mdi:whatsapp" width="20" height="20" />,
  },
];
