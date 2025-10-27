"use client";
import Threads from "@/app/components/ui/threads";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  const handleScroll = () => {
    const nextSection = document.querySelector("#next-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="relative bg-white md:h-screen h-[70vh] flex flex-col justify-center items-center">
      {/* checkbox */}
      {/* <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#4343431f_1px,#b7b7b711_1px)] bg-[size:8px_8px]" /> */}

      <figure className="absolute inset-0 h-full w-full  opacity-10 z-[0] pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          alt="backgorund-image"
          width={1000}
          height={1000}
          className="object-cover h-full w-full"
        />
      </figure>

      <div className="relative z-[2] lg:w-[60%] w-[85%] mx-auto md:space-y-8 space-y-6 flex flex-col items-center">
        <h2 className="text-zinc-900 font-bold lg:text-5xl sm:text-4xl text-3xl  text-center leading-[1.3]">
          Your Premier{" "}
          <span className="text-gradient   tracking-wide">Digital</span>{" "}
          Solutions Partner for IT{" "}
          <span className="text-gradient   tracking-wide">Excellence</span>.
        </h2>
        <p className="font-medium text-black/70 text-center lg:w-[70%] mx-auto md:text-base text-sm">
          Digital Target is focused solely on direct response. Where Technology
          Pumps Through Our Veins, Fueling Direct Response Excellence.
        </p>
        <Link href="/contact">
          <button
            name="get-a-quote"
            className="rounded-full bg-secondarymain/80 hover:bg-secondarymain ease-in-out duration-200 px-4 py-2 text-white text-sm font-medium flex items-center gap-2"
          >
            <Icon icon="stash:arrow-right-duotone" width="24" height="24" /> Get
            a Quote
          </button>
        </Link>
      </div>
      <div
        className="opacity-60 md:block hidden"
        style={{ width: "100%", height: "650px", position: "absolute" }}
      >
        <Threads
          amplitude={1.8}
          distance={0.8}
          enableMouseInteraction={false}
        />
      </div>
      <div className="z-[2] absolute left-1/2 -translate-x-1/2 bottom-5  ">
        <button
          name="scroll-to-service"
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
