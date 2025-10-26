"use client";
import { navdata } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

const Header = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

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
      <div className="max-w-4xl bg-white backdrop-filter backdrop-blur-sm bg-opacity-10 mt-4 p-2 rounded-full border border-primarymain/20  xl:mx-auto mx-4 w-full flex justify-between items-center">
        <Link href="/">
          <Image
            src="/logo/logo.png"
            alt="logo"
            width={500}
            height={500}
            className="object-contain h-12 w-fit"
          />
        </Link>

        <nav className="flex items-center gap-10 overflow-hidden">
          {navdata.map((item, index) => (
            <div key={index}>
              <Link href={item.path} className="group relative ">
                <span
                  className={`${
                    item.path === pathname ? "text-primarymain " : ""
                  } font-medium   text-sm block transition-transform duration-300 group-hover:-translate-y-full`}
                >
                  {item.name}
                </span>
                <span
                  className={`${
                    item.path === pathname ? "text-primarymain " : ""
                  } font-medium   text-sm absolute top-full left-0 transition-transform duration-300 group-hover:-translate-y-full`}
                >
                  {item.name}
                </span>
              </Link>
            </div>
          ))}
        </nav>
        <button className="rounded-full bg-green-500 hover:bg-green-400 px-2 cursor-pointer hover:scale-110 ease-in-out duration-200 py-2 text-white text-sm font-medium flex items-center gap-2">
          <Icon icon="logos:whatsapp-icon" width="24" height="24" />
        </button>
      </div>
    </main>
  );
};

export default Header;
