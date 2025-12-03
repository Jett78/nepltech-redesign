import { Testimonial } from "@/types/testimonial";
import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";

const TestimonialCard = ({ item }: { item: Testimonial }) => {
  return (
    <div className="relative bg-white shadow-sm z-[1] flex flex-col items-center justify-center text-center md:space-y-8 space-y-6 lg:p-12 md:p-8 p-4 border border-primarymain/20 rounded-md  ">
      <Icon
        icon="icon-park-outline:quote"
        width="48"
        height="48"
        className="mx-auto text-secondarymain"
      />
      <p className=" mx-auto md:text-base text-sm leading-[1.8]  ">
        {item.message}
      </p>
      <div className="space-y-2">
        <Image
          src={item.avatar}
          alt="avatar"
          width={100}
          height={100}
          loading="lazy"
          className="h-20 w-20 mx-auto rounded-full object-cover"
        />
        <h2 className="md:text-lg text-sm  font-medium ">{item.name}</h2>
        <p className="font-medium text-primarymain md:text-base text-xs">
          {item.designation}
        </p>
      </div>

      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#6767671f_1px,#f3f3f311_1px)] bg-[size:8px_8px]" />
    </div>
  );
};

export default TestimonialCard;
