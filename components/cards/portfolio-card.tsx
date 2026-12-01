"use client";
import { Portfolio } from "@/types/portfolio";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const PortfolioCard = ({ item }: { item: Portfolio }) => {
  return (
    // <Link href={`${item?.projectLink}`} target="_blank">
    //   <div className="border bg-white p-3 rounded-md group cursor-pointer">
    //     <figure className="overflow-hidden rounded-md">
    //       <Image
    //         src={item.imageUrl}
    //         width={1000}
    //         height={1000}
    //         alt="logo"
    //         loading="lazy"
    //         className="w-full h-72  rounded-md group-hover:scale-110 ease-in-out duration-300"
    //       />
    //     </figure>

    //     <div className="mt-4 mx-2 flex justify-between">
    //       <header>
    //         <h2 className="font-medium text-base">{item.title}</h2>
    //         <p className="text-lighttext text-xs font-medium">
    //           {item.projectCategory}
    //         </p>
    //       </header>
    //       <span className="rounded-full bg-secondarymain group-hover:bg-primarymain ease-in-out duration-300 text-white p-1 h-fit w-fit ">
    //         <Icon icon="mynaui:link-solid" width="16" height="16" />
    //       </span>
    //     </div>
    //   </div>
    // </Link>

    <Link
      href={item?.projectLink || "#"}
      target="_blank"
      onClick={(e) => {
        if (!item?.projectLink) {
          e.preventDefault();
        }
      }}
      className="block"
    >
      {" "}
      <CardContainer className="inter-var w-full">
        <CardBody className="border h-fit bg-white p-3 rounded-md group cursor-pointer w-full">
          <CardItem
            translateZ="80"
            className="w-full overflow-hidden rounded-md "
          >
            <Image
              src={item.imageUrl}
              width={1000}
              height={1000}
              alt="logo"
              loading="lazy"
              className="w-full sm:h-72 h-60  rounded-md group-hover:scale-110 ease-in-out duration-300"
            />
          </CardItem>
          <CardItem
            translateZ="80"
            className="mt-4 mx-2 w-full flex justify-between"
          >
            <header>
              <h2 className="font-medium text-base">{item.title}</h2>{" "}
              <p className="text-lighttext text-xs font-medium">
                {item.projectCategory}{" "}
              </p>{" "}
            </header>
            <span className="rounded-full bg-secondarymain group-hover:bg-primarymain ease-in-out duration-300 text-white p-1 h-fit w-fit ">
              <Icon icon="mynaui:link-solid" width="16" height="16" />{" "}
            </span>
          </CardItem>
        </CardBody>
      </CardContainer>
    </Link>
  );
};

export default PortfolioCard;
