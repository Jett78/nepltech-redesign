"use client";
import PrimaryButton from "@/components/button/primary-button";
import { Icon } from "@iconify/react";
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import EnquiryForm from "@/components/forms/enquiry-form";

type CourseSlugBannerProps = {
  title: string;
  startDate: string[];
  banner: string;
  duration: string;
  price?: string;
  markedPrice: string;
};

const CourseSlugBanner = ({
  title,
  banner,
  duration,
  startDate,
  price,
  markedPrice,
}: CourseSlugBannerProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{ backgroundImage: `url(${banner})` }}
      className=" bg-fixed  bg-cover  md:h-[28em] h-[25em]  relative"
    >
      <div className="bg-gradient-to-br from-red-800/70 to-blue-900/70  absolute inset-0" />
      <div className="text-white z-[1] w-full lg:w-[50%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/4 text-center space-y-6 flex flex-col items-center">
        <h2 className=" sm:text-3xl text-2xl font-bold leading-[1.2]">
          {title}
        </h2>
        <section className="flex items-center sm:gap-8 gap-4">
          <div className="flex gap-1 items-center">
            <Icon
              icon="weui:time-outlined"
              width="16"
              height="16"
              className=""
            />
            <span className="md:text-base text-xs font-medium text-white">
              {duration}
            </span>
          </div>
          <div className="flex gap-1 items-center">
            {(price?.trim() || markedPrice?.trim()) && (
              <>
                <Icon
                  icon="ion:pricetag-outline"
                  width="16"
                  height="16"
                  className=""
                />
                {price?.trim() ? (
                  Number(markedPrice) > Number(price) ? (
                    <>
                      <span className="line-through text-gray-400 mr-2">
                        Rs. {Number(markedPrice).toLocaleString()}
                      </span>
                      <span className="md:text-base text-xs font-medium text-white">
                        Rs. {Number(price).toLocaleString()} / per person
                      </span>
                    </>
                  ) : (
                    <span className="md:text-base text-xs font-medium text-white">
                      Rs. {Number(price).toLocaleString()} / per person
                    </span>
                  )
                ) : (
                  <span className="md:text-base text-xs font-medium text-white">
                    Rs. {Number(markedPrice).toLocaleString()} / per person
                  </span>
                )}
              </>
            )}
          </div>
        </section>

        <PrimaryButton
          title="Enroll Now"
          type="submit"
          onClick={() => setOpen(!open)}
        />
      </div>

      {/* bottom svg */}
      <div className="absolute -bottom-2 md:h-14 h-8 w-full overflow-hidden leading-none">
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            fill="#FBFAF6"
          />
        </svg>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed bg-black/50 backdrop-blur-sm inset-0 h-full w-full z-7"
        />
      )}
      <AnimatePresence>
        {open && (
          <div className="fixed z-8 left-1/2 -translate-x-1/2 top-[55%] -translate-y-1/2  md:w-fit w-full ">
            <EnquiryForm
              setOpen={setOpen}
              title={title}
              startDate={startDate}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseSlugBanner;
