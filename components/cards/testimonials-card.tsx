import { Testimonial } from "@/types/testimonial";
import { Icon } from "@iconify/react";
import Image from "next/image";
import React from "react";

const TestimonialCard = ({ item }: { item: Testimonial }) => {
  return (
    <div className="testimonial-card relative bg-white border border-primarymain/20 shadow-sm   text-center   md:p-6 p-4  rounded-md  ">
      <div className="absolute inset-0 z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#6767671f_1px,#f3f3f311_1px)] bg-[size:8px_8px]" />

      <div className=" md:space-y-8 space-y-6 flex flex-col items-center justify-center">
        <Icon
          icon="icon-park-outline:quote"
          width="48"
          height="48"
          className="mx-auto text-secondarymain"
        />
        <p className="testimonial-message mx-auto  text-sm leading-[1.7] text-zinc-600  ">{item.message}</p>
        <div>
          <Image
            src={item.avatar}
            alt="avatar"
            width={100}
            height={100}
            loading="lazy"
            className="h-20 w-20 mx-auto rounded-full object-cover"
          />
          <div>
            <h2 className="md:text-base text-sm font-medium mt-4 text-gray-800">
              {item.name}
            </h2>
            <p className="font-medium text-primarymain md:text-base text-xs ">
              {item.designation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
