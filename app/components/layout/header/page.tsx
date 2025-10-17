"use client";
import ElectricBorder from "@/components/ElectricBorder";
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
      <div className="max-w-4xl bg-white/90 backdrop-filter backdrop-blur-sm bg-opacity-10 mt-4 p-2 rounded-full border border-zinc-100  xl:mx-auto mx-4 w-full flex justify-between items-center">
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

        <ElectricBorder
          color="#29eb1c"
          speed={1}
          chaos={0.1}
          thickness={2}
          style={{ borderRadius: 20 }}
          className=" ease-in-out duration-300 cursor-pointer hover:bg-green-500 hover:text-white "
        >
          <div
            className="px-6 py-2 flex items-center gap-2 text-sm font-medium"
            style={{ margin: "6px 0 0", opacity: 0.9 }}
          >
            <Icon icon="logos:whatsapp-icon" width="24" height="24" />
            Whastapp
          </div>
        </ElectricBorder>
      </div>
    </main>
  );
};

export default Header;
