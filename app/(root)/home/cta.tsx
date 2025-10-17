import ElectricBorder from "@/components/ElectricBorder";
import { Icon } from "@iconify/react";
import React from "react";

const Cta = () => {
  return (
    <div className='bg-[url("https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170")]  bg-fixed bg-cover h-[65vh] relative'>
      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#c4c4c4_1px,#efefef11_1px)] bg-[size:8px_8px]" />
      <div className="bg-gradient-to-br from-black via-black/50 to-transparent absolute inset-0" />
      <div className="text-white z-[1] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center space-y-6 flex flex-col items-center">
        <h2 className="text-5xl font-bold leading-[1.2]">
          Ready to Transform your Scheduling?
        </h2>
        <p>We are ready to help you achieve your goals</p>
        <ElectricBorder
          color="#29eb1c"
          speed={1}
          chaos={0.1}
          thickness={2}
          style={{ borderRadius: 20 }}
          className="w-fit ease-in-out duration-300 cursor-pointer bg-green-500 hover:bg-green-600 text-white"
        >
          <div
            className="px-6 py-2 flex items-center gap-2 text-sm font-medium"
            style={{ margin: "6px 0 0", opacity: 0.9 }}
          >
            <Icon icon="lets-icons:arrow-right" width="24" height="24" /> Get
            Started
          </div>
        </ElectricBorder>
      </div>
    </div>
  );
};

export default Cta;
