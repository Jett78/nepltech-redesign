"use client";
import { navdata } from "@/constants";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";

const MobileSliderNav = ({
  setIsOpen,
}: {
  setIsOpen: React.Dispatch<boolean>;
}) => {
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname, setIsOpen]);

  return (
    <div>
      <div className="flex justify-between">
        <Link href="/">
          <Image
            src="/logo/logo.png"
            alt="logo"
            width={500}
            height={500}
            className="object-contain h-12 w-fit"
          />
        </Link>

        <Icon
          onClick={() => setIsOpen(false)}
          icon="hugeicons:cancel-01"
          width="24"
          height="24"
        />
      </div>
      <nav className="my-4 flex flex-col     overflow-hidden">
        {navdata.map((item, index) => (
          <div key={index}>
            <Link href={item.path} className="group relative ">
              <span
                className={`${
                  item.path === pathname ? "text-primarymain " : ""
                } font-medium py-5 border-b  text-sm block transition-transform duration-300 group-hover:-translate-y-full`}
              >
                {item.name}
              </span>
            </Link>
          </div>
        ))}
      </nav>

      <Link href="https://wa.me/9703808520" target="_blank">
        <button
          name="whatsapp"
          className="rounded-full bg-green-500 hover:bg-green-400  cursor-pointer hover:scale-110 ease-in-out duration-200 py-2 px-4 text-white text-sm font-medium flex items-center gap-2"
        >
          <Icon icon="logos:whatsapp-icon" width="24" height="24" />
          Whastapp
        </button>
      </Link>
    </div>
  );
};

export default MobileSliderNav;
