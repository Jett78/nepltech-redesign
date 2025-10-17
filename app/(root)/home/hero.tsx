"use client";
import ElectricBorder from "@/app/components/ui/electric-border";
import Threads from "@/app/components/ui/threads";
import { Icon } from "@iconify/react";
import React from "react";

const Hero = () => {
  const handleScroll = () => {
    const nextSection = document.querySelector("#next-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="relative bg-white h-screen flex flex-col justify-center items-center">
      {/* checkbox */}
      <div className="absolute inset-0 z-[1] pointer-events-none h-full w-full  bg-[linear-gradient(to_right,#f4f4f4_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f4_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>{" "}
      <div className="bg-gradient-to-b from-primarymain/10 via-white to-transparent absolute inset-0" />
      <div className="relative z-[2] w-[60%] mx-auto space-y-8 flex flex-col items-center">
        <h2 className="text-zinc-900 font-bold text-5xl  text-center leading-[1.3]">
          Your Premier{" "}
          <span className="text-gradient font-serif italic">Digital</span>{" "}
          Solutions Partner for IT{" "}
          <span className="text-gradient font-serif italic">Excellence</span>.
        </h2>
        <p className="font-medium text-lighttext text-center w-[70%] mx-auto">
          Digital Target is focused solely on direct response. Where Technology
          Pumps Through Our Veins, Fueling Direct Response Excellence.
        </p>

        <ElectricBorder
          color="#D71F2B"
          speed={1}
          chaos={0.1}
          thickness={2}
          style={{ borderRadius: 20 }}
          className=" ease-in-out duration-300 cursor-pointer bg-primarymain hover:bg-primarymain text-white  "
        >
          <div
            className="px-8 py-2 font-medium text-sm"
            style={{ margin: "6px 0 0", opacity: 0.9 }}
          >
            Get a Quote
          </div>
        </ElectricBorder>
      </div>
      <div
        className="opacity-60"
        style={{ width: "100%", height: "600px", position: "absolute" }}
      >
        <Threads
          amplitude={1.8}
          distance={0.9}
          enableMouseInteraction={false}
        />
      </div>
      <div className="z-[2] absolute left-1/2 -translate-x-1/2 bottom-10  ">
        <button
          onClick={handleScroll}
          className="bg-white hover:bg=zinc-100 hover:scale-110 cursor-pointer  ease-in-out duration-300  p-2 rounded-full border shadow-sm"
        >
          <Icon
            icon="iconamoon:arrow-down-2-light"
            width="30"
            height="30"
            className="animate-bounce"
          />
        </button>
      </div>
    </div>
  );
};

export default Hero;
