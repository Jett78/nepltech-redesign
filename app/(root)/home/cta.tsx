import { Icon } from "@iconify/react";
import Link from "next/link";
import React from "react";

const Cta = () => {
  return (
    <div className='bg-[url("https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170")] bg-fixed  bg-cover  h-[60vh]  relative'>
      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#c4c4c4_1px,#efefef11_1px)] bg-[size:8px_8px]" />
      <div className="bg-gradient-to-br from-red-600/60 to-blue-600/60  absolute inset-0" />
      <div className="text-white z-[1] w-full lg:w-[50%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center space-y-6 flex flex-col items-center">
        <h2 className="md:text-5xl sm:text-4xl text-2xl font-bold leading-[1.2]">
          Ready to Transform your Scheduling?
        </h2>
        <p className="md:text-base text-sm">
          We are ready to help you achieve your goals
        </p>
        <Link href="/contact">
          <button
            name="contact-now"
            className="rounded-full bg-green-500 hover:bg-secondarymain ease-in-out duration-300 px-4 py-2 text-white text-sm font-medium flex items-center gap-2"
          >
            <Icon icon="stash:arrow-right-duotone" width="24" height="24" />
            Contact Now
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Cta;
