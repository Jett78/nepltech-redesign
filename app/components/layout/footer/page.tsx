import { navdata } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative  bg-secondarymain text-white">
      <div className="relative z-[1] max-w-7xl xl:mx-auto mx-4 mb-4 md:mt-8 mt-4">
        <section className="grid lg:grid-cols-3 gap-x-6 gap-y-10 md:my-12 my-8">
          <div>
            <Link href="/">
              <Image src="/logo/logo.png" width={100} height={100} alt="logo" />
            </Link>

            <p className="text-white/80 my-6 text-sm leading-[1.8] ">
              Driven by innovation, we merge design and technology to build
              seamless, scalable, and impactful digital products for the modern
              world
            </p>

            <div className="flex flex-col my-6 gap-2">
              <div className="flex items-center gap-1">
                <Icon icon="fluent:call-48-regular" width="24" height="24" />
                <a href="tel:015922332" className="font-medium text-xs">
                  01-5922332
                </a>{" "}
              </div>
              <div className="flex items-center gap-1">
                <Icon icon="mdi-light:email" width="24" height="24" />{" "}
                <a
                  href="mailto:info@nepaltechinnovations.com"
                  className="font-medium text-xs "
                >
                  info@nepaltechinnovations.com
                </a>
              </div>
              <div className="flex items-center gap-1">
                <Icon icon="humbleicons:location" width="24" height="24" />{" "}
                <span className="font-medium text-xs ">
                  Kumaripati, Lalitpur
                </span>
              </div>
            </div>

            <div className=" flex gap-2 ">
              {connectdata.map((item, index) => (
                <div key={index}>
                  <Link href={item.path} className="flex items-center gap-2">
                    <span className="">{item.icon}</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between gap-8">
            <div>
              <h2 className="font-semibold sm:text-lg text-base text-white ">
                Quick Links
              </h2>
              <div className="space-y-4 sm:mt-8 mt-4 ">
                {navdata.map((item, index) => (
                  <div key={index}>
                    <Link href={item.path}>
                      <h2 className=" text-white/80 text-xs font-medium ease-in-out duration-200 hover:text-white hover:scale-105">
                        {item.name}
                      </h2>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-semibold sm:text-lg text-base text-white ">
                Services
              </h2>
              <div className="space-y-4 sm:mt-8 mt-4 ">
                {servicesdata.map((item, index) => (
                  <div key={index}>
                    <h2 className="text-white/80  text-xs font-medium">
                      {item.name}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.4958153073253!2d85.3151778753565!3d27.67106667620333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb17000477c865%3A0xc8d8ea8f33bee317!2sNepal%20Tech%20Innovations%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1762856675835!5m2!1sen!2snp"
              loading="lazy"
              height="full"
              className="w-full h-[50vh] mx-auto rounded-lg shadow-md"
            ></iframe>
          </div>
        </section>
      </div>
      <div className="  bg-zinc-950 py-2">
        <div className="max-w-7xl xl:mx-auto mx-4 flex flex-wrap gap-2  sm:justify-between justify-center  ">
          <div className="flex md:gap-8 gap-2">
            {companydata.map((item, index) => (
              <div key={index}>
                <Link href={item.path}>
                  <h2 className="  text-xs ease-in-out duration-200 text-white/80 hover:text-white hover:scale-105">
                    {item.name}
                  </h2>
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center  text-xs text-white/80">
            Copyright © {currentYear} Nepaltech. All rights reserved.
          </p>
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
    path: "https://wa.me/970-3808520",

    icon: <Icon icon="mdi:whatsapp" width="24" height="24" />,
  },
];

const servicesdata = [
  {
    name: "Web Development",
  },
  {
    name: "App Development",
  },
  {
    name: "Digital Marketting",
  },
  {
    name: "Graphic Design",
  },
];
