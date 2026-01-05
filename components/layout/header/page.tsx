"use client";
import { navdata } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import MobileSliderNav from "./mobile-slider-nav";
import useSWR from "swr";
import { Career } from "@/types/career";
import { careerService } from "@/services/career-service";

const fetchCareer = async (): Promise<Career[]> => {
  const res = await careerService.fetchAllCareer();

  return res;
};
const Header = () => {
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
      <div className="lg:max-w-4xl md:max-w-2xl  w-full bg-white backdrop-filter backdrop-blur-sm bg-opacity-10 md:mt-4 p-2  md:rounded-full border-b md:border border-primarymain/20  mx-auto  flex justify-between items-center">
        <Link href="/">
          <Image
            src="/logo/logo.png"
            alt="logo"
            width={500}
            height={500}
            className="object-contain h-12 w-fit"
          />
        </Link>

        <nav className="sm:flex hidden items-center md:gap-10 gap-8  overflow-hidden">
          {navdata.map((item, index) => (
            <div key={index}>
              <Link href={item.path} className="group relative ">
                <span
                  className={`${
                    item.path === pathname ? "text-secondarymain " : ""
                  } font-medium text-xs block transition-transform duration-300 group-hover:-translate-y-full`}
                >
                  {item.name}
                </span>
                <span
                  className={`${
                    item.path === pathname ? "text-secondarymain " : ""
                  } font-medium text-xs absolute top-full left-0 transition-transform duration-300 group-hover:-translate-y-full`}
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

        <Link href="https://wa.me/9703808520" target="_blank">
          <button
            name="whatsapp"
            className="sm:flex hidden  rounded-full bg-green-500 hover:bg-green-400 px-2 cursor-pointer hover:scale-110 ease-in-out duration-200 py-2 text-white text-sm font-medium  items-center gap-2"
          >
            <Icon icon="logos:whatsapp-icon" width="24" height="24" />
          </button>
        </Link>

        <div onClick={() => setIsOpen(true)} className="sm:hidden block">
          <Icon icon="system-uicons:menu-hamburger" width="32" height="32" />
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
    </main>
  );
};

export default Header;
