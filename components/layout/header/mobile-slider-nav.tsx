"use client";
import { navbarNavData as navdata } from "@/constants";
import { whatsappHref } from "@/constants/site-defaults";
import { useSiteSetting } from "@/lib/use-site-setting";
import { careerService } from "@/services/career-service";
import { Career } from "@/types/career";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import useSWR from "swr";

const fetchCareer = async (): Promise<Career[]> => {
  const res = await careerService.fetchAllCareer();

  return res;
};
const MobileSliderNav = ({
  setIsOpen,
}: {
  setIsOpen: React.Dispatch<boolean>;
}) => {
  const { setting } = useSiteSetting();
  const pathname = usePathname();

  const { data: career = [] } = useSWR(["career"], fetchCareer, {
    revalidateOnFocus: true,
  });
  useEffect(() => {
    setIsOpen(false);
  }, [pathname, setIsOpen]);

  return (
    <div>
      <div className="flex justify-between">
        <Link href="/">
          <Image
            src={setting.logoUrl || "/logo/logo.png"}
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
      <nav className="my-4 flex flex-col  overflow-hidden">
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

              {item.name === "Career" && career?.length > 0 && (
                <span className="absolute w-fit  top-0 right-0 pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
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

      <Link href={whatsappHref(setting.whatsappNumber)} target="_blank">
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
