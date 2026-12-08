"use client";
import { navbarNavData as navdata } from "@/constants";
import { whatsappHref } from "@/constants/site-defaults";
import { useSiteSetting } from "@/lib/use-site-setting";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import MobileSliderNav from "./mobile-slider-nav";
import ThemeToggle from "../theme-toggle";
import useSWR from "swr";
import { Career } from "@/types/career";
import { careerService } from "@/services/career-service";

const fetchCareer = async (): Promise<Career[]> => {
  const res = await careerService.fetchAllCareer();

  return res;
};
const Header = () => {
  const { setting } = useSiteSetting();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const { data: career = [] } = useSWR(["career"], fetchCareer, {
    revalidateOnFocus: true,
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  return (
    <main
      className={`fixed w-full z-[10] transition-transform duration-500 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="w-full bg-secondarymain text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-1 text-center text-[13px]">
          <span>
            <span className="mr-1 text-yellow-300">✦</span> For modern website
            design contact us
          </span>
          <Link
            href="/contact"
            className="quote-btn rounded-full bg-white px-4 py-1 text-xs font-semibold text-secondarymain transition hover:bg-primarymain hover:text-white dark:bg-white dark:text-secondarymain"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>

      <div className="w-full border-b border-secondarymain/10 bg-white/95 shadow-xs backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2">
        <Link href="/" className="theme-logo-chip">
          <Image
            src={setting.logoUrl || "/logo/logo.png"}
            alt="logo"
            width={500}
            height={500}
            className="object-contain h-12 w-fit"
          />
        </Link>

        <nav className="sm:flex hidden items-center lg:gap-10 md:gap-6 gap-4  overflow-hidden">
          {navdata.map((item, index) => (
            <div key={index}>
              <Link href={item.path} className="group relative ">
                <span
                  className={`${
                    item.path === pathname
                      ? "text-secondarymain dark:text-blue-400"
                      : "dark:text-zinc-200"
                  } font-medium lg:text-sm text-xs block transition-transform duration-300 group-hover:-translate-y-full`}
                >
                  {item.name}
                </span>
                <span
                  className={`${
                    item.path === pathname
                      ? "text-secondarymain dark:text-blue-400"
                      : "dark:text-zinc-200"
                  } font-medium lg:text-sm text-xs absolute top-full left-0 transition-transform duration-300 group-hover:-translate-y-full`}
                >
                  {item.name}
                </span>

                {item.name === "Career" && career?.length > 0 && (
                  <span className="absolute w-fit  -top-2 -right-4 pointer-events-none">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        cx="12.1"
                        cy="12.1"
                        r="1"
                        fill="none"
                        stroke="#d60b0b"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </span>
                )}
              </Link>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link href={whatsappHref(setting.whatsappNumber)} target="_blank">
          <button
            name="whatsapp"
            className="sm:flex hidden     cursor-pointer hover:scale-110 ease-in-out duration-200 "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="2.5em"
              height="2.5em"
              viewBox="0 0 256 258"
            >
              <defs>
                <linearGradient
                  id="SVGBRLHCcSy"
                  x1="50%"
                  x2="50%"
                  y1="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#1faf38" />
                  <stop offset="100%" stopColor="#60d669" />
                </linearGradient>
                <linearGradient
                  id="SVGHW6lecxh"
                  x1="50%"
                  x2="50%"
                  y1="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#f9f9f9" />
                  <stop offset="100%" stopColor="#fff" />
                </linearGradient>
              </defs>
              <path
                fill="url(#SVGBRLHCcSy)"
                d="M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004"
              />
              <path
                fill="url(#SVGHW6lecxh)"
                d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z"
              />
              <path
                fill="#fff"
                d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64"
              />
            </svg>
          </button>
        </Link>

        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-md bg-primarymain px-2 lg:px-4 py-2.5 whitespace-nowrap text-xs font-semibold tracking-wide text-white transition hover:bg-secondarymain sm:inline-flex"
        >
          LET’S TALK
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </Link>
        <div onClick={() => setIsOpen(true)} className="sm:hidden block cursor-pointer">
          <Icon icon="system-uicons:menu-hamburger" width="32" height="32" />
        </div>
        </div>

        <div
          className={`${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }  bg-white z-[11] h-screen  overflow-y-scroll w-60 p-2 fixed top-0 left-0 ease-in-out duration-500 sm:hidden`}
        >
          <div className="flex-1 overflow-y-scroll ">
            <MobileSliderNav setIsOpen={setIsOpen} />
          </div>
        </div>

        {isOpen && (
          <div
            onClick={() => {
              setIsOpen(false);
            }}
            className={`fixed sm:hidden h-screen  inset-0 backdrop-blur-xl bg-black/10 z-[1]"
             `}
          />
        )}
        </div>
      </div>
    </main>
  );
};

export default Header;
