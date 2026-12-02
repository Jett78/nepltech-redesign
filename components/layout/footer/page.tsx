import { navdata } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative border-t border-zinc-200 bg-white text-[#0B2E5C]">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondarymain via-[#3E7CB1] to-primarymain" />
      <div className="mx-auto w-full max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <section className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block rounded-2xl border border-zinc-100 bg-zinc-50 p-3">
              <Image
                src="/logo/logo.png"
                width={100}
                height={100}
                alt="logo"
              />
            </Link>

            <p className="my-6 max-w-sm text-sm leading-[1.8] text-zinc-500">
              Driven by innovation, we merge design and technology to build
              seamless, scalable, and impactful digital products for the
              modern world
            </p>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Follow Us
            </p>
            <div className="flex gap-2.5">
              {connectdata.map((item, index) => (
                <Link
                  key={index}
                  href={item.path}
                  target="_blank"
                  aria-label={item.name}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-500 transition hover:border-primarymain hover:bg-primarymain hover:text-white"
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0B2E5C]">
              Quick Links
            </h2>
            <span className="mt-3 flex gap-1">
              <span className="h-1 w-8 rounded-full bg-primarymain" />
              <span className="h-1 w-3 rounded-full bg-zinc-300" />
            </span>
            <div className="mt-6 space-y-3.5">
              {navdata.map((item, index) => (
                <div key={index}>
                  <Link
                    href={item.path}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition hover:text-[#0B2E5C]"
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
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0B2E5C]">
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
                  <p className="text-xs text-zinc-400">Call us</p>
                  <a
                    href="tel:015922332"
                    className="text-sm font-semibold text-[#0B2E5C] hover:text-primarymain"
                  >
                    01-5922332
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-secondarymain/10 text-secondarymain">
                  <Icon icon="mdi-light:email" width="20" height="20" />
                </span>
                <div>
                  <p className="text-xs text-zinc-400">Email us</p>
                  <a
                    href="mailto:info@nepaltechinnov.com"
                    className="text-sm font-semibold text-[#0B2E5C] hover:text-primarymain"
                  >
                    info@nepaltechinnov.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-secondarymain/10 text-secondarymain">
                  <Icon icon="humbleicons:location" width="20" height="20" />
                </span>
                <div>
                  <p className="text-xs text-zinc-400">Visit us</p>
                  <span className="text-sm font-semibold text-[#0B2E5C]">
                    Khumaltar, Lalitpur
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-zinc-200 bg-[#F4F8FE] p-5">
              <p className="text-sm font-semibold text-[#0B2E5C]">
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
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0B2E5C]">
              Find Us Here
            </h2>
            <span className="mt-3 flex gap-1">
              <span className="h-1 w-8 rounded-full bg-primarymain" />
              <span className="h-1 w-3 rounded-full bg-zinc-300" />
            </span>
            <iframe
              name="google-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4958153073253!2d85.3151778753565!3d27.67106667620333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb17000477c865%3A0xc8d8ea8f33bee317!2sNepal%20Tech%20Innovations%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1762856675835!5m2!1sen!2snp"
              loading="lazy"
              className="mt-6 h-64 w-full rounded-2xl border border-zinc-200 lg:h-[calc(100%-3.5rem)] lg:min-h-64"
            ></iframe>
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
                  className="text-xs text-zinc-500 transition duration-200 hover:text-[#0B2E5C]"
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
    icon: <Icon icon="simple-icons:facebook" width="24" height="24" />,
  },
  {
    name: "Instagram",
    path: "https://www.instagram.com/nepaltechinnov ",

    icon: <Icon icon="iconoir:instagram" width="24" height="24" />,
  },
  {
    name: "LinkedIn",
    path: "https://www.linkedin.com/company/100920011 ",

    icon: <Icon icon="circum:linkedin" width="24" height="24" />,
  },
  {
    name: "Whatsapp",
    path: "https://wa.me/9703808520",

    icon: <Icon icon="mdi:whatsapp" width="24" height="24" />,
  },
];
