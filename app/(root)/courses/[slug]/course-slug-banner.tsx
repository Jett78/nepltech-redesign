import { Icon } from "@iconify/react";
import React from "react";

const CourseSlugBanner = () => {
  return (
    <div className='bg-[url("https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170")] bg-fixed  bg-cover  h-[40vh]  relative'>
      <div className="bg-gradient-to-br from-red-600/50 to-blue-600/50  absolute inset-0" />
      <div className="text-white z-[1] w-full lg:w-[50%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/4 text-center space-y-6 flex flex-col items-center">
        <h2 className=" sm:text-3xl text-2xl font-bold leading-[1.2]">
          SEO Optimization in Nepal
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
              3 months
            </span>
          </div>
          <div className="flex gap-1 items-center">
            <Icon
              icon="ion:pricetag-outline"
              width="16"
              height="16"
              className=""
            />
            <span className="md:text-base text-xs font-medium text-white">
              Rs.25,000/ per person
            </span>
          </div>
        </section>
      </div>

      {/* bottom svg */}
      <div className="absolute bottom-0 md:h-14 h-8 w-full overflow-hidden leading-none">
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
    </div>
  );
};

export default CourseSlugBanner;
