import { navdata } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative   bg-white">
      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#6767671f_1px,#f3f3f311_1px)] bg-[size:8px_8px]" />
      {/* <div className="absolute inset-0 z-[0] pointer-events-none h-full w-full  bg-[linear-gradient(to_right,#e4e4e4_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e4_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>{" "} */}
      <div className="relative z-[1] max-w-7xl xl:mx-auto mx-4 mb-4 mt-8">
        <section className="flex justify-between items-center">
          <Link href="/">
            <Image src="/logo/logo.png" width={100} height={100} alt="logo" />
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Icon icon="fluent:call-48-regular" width="24" height="24" />
              <span className="font-medium text-sm text-primarymain">
                +977-9898989898
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Icon icon="mdi-light:email" width="24" height="24" />{" "}
              <span className="font-medium text-sm text-primarymain">
                nepaltech@gmail.com
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Icon icon="humbleicons:location" width="24" height="24" />{" "}
              <span className="font-medium text-sm text-primarymain">
                kumaripati,lalitpur
              </span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-4 gap-6 my-12">
          <div>
            <h2 className="font-semibold text-xl text-secondarymain">
              Quick Links
            </h2>
            <div className="space-y-4 mt-8 ">
              {navdata.map((item, index) => (
                <div key={index}>
                  <Link href={item.path}>
                    <h2 className="font-medium text-lighttext ">{item.name}</h2>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-xl text-secondarymain">
              Services
            </h2>
            <div className="space-y-4 mt-8 ">
              {servicesdata.map((item, index) => (
                <div key={index}>
                  <h2 className="font-medium text-lighttext ">{item.name}</h2>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-xl text-secondarymain">
              Company
            </h2>
            <div className="space-y-4 mt-8">
              {companydata.map((item, index) => (
                <div key={index}>
                  <Link href={item.path}>
                    <h2 className="font-medium text-lighttext">{item.name}</h2>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-xl text-secondarymain">
              Connect with us
            </h2>
            <div className="space-y-4 mt-8 ">
              {connectdata.map((item, index) => (
                <div key={index}>
                  <Link href={item.path} className="flex items-center gap-2">
                    <span className="text-zinc-500">{item.icon}</span>
                    <h2 className="font-medium text-lighttext">{item.name}</h2>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="flex justify-center items-center border-t pt-4">
          <p className="font-medium text-primarymain">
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
    path: "/",
  },
  {
    name: "Privacy Policy",
    path: "/",
  },
  {
    name: "Cookie Policy",
    path: "/",
  },
  {
    name: "Support",
    path: "/",
  },
];
const connectdata = [
  {
    name: "Facebook",
    path: "/",
    icon: <Icon icon="simple-icons:facebook" width="24" height="24" />,
  },
  {
    name: "Instagram",
    path: "/",

    icon: <Icon icon="iconoir:instagram" width="24" height="24" />,
  },
  {
    name: "LinkedIn",
    path: "/",

    icon: <Icon icon="circum:linkedin" width="24" height="24" />,
  },
  {
    name: "Whatsapp",
    path: "/",

    icon: <Icon icon="mdi:whatsapp" width="24" height="24" />,
  },
];

const servicesdata = [
  {
    name: "Web Design/ Development",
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
