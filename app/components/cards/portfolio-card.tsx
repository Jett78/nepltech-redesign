import { Portfolio } from "@/types/portfolio";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const PortfolioCard = ({ item }: { item: Portfolio }) => {
  return (
    <Link href={`${item?.projectLink}`} target="_blank">
      <div className="border bg-white p-3 rounded-md group cursor-pointer">
        <figure className="overflow-hidden rounded-md">
          <Image
            src={item.imageUrl}
            width={1000}
            height={1000}
            alt="logo"
            loading="lazy"
            className="w-full h-72  rounded-md group-hover:scale-110 ease-in-out duration-300"
          />
        </figure>

        <div className="mt-4 mx-2 flex justify-between">
          <header>
            <h2 className="font-medium text-base">{item.title}</h2>
            <p className="text-lighttext text-xs font-medium">
              {item.projectCategory}
            </p>
          </header>
          <span className="rounded-full bg-secondarymain group-hover:bg-primarymain ease-in-out duration-300 text-white p-1 h-fit w-fit ">
            <Icon icon="mynaui:link-solid" width="16" height="16" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PortfolioCard;
