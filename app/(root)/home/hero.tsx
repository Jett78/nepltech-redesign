"use client";
import { GridScan } from "@/components/ui/grid-scan";
import Shuffle from "@/components/ui/shuffle";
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
    <div className="relative bg-black md:h-screen h-[70vh] flex flex-col justify-center items-center">
      <div
        style={{ position: "absolute" }}
        className="md:h-screen h-[70vh] w-full absolute inset-0 top-0"
      >
        <GridScan
          sensitivity={0.55}
          lineThickness={0.2}
          linesColor="#0c0000"
          gridScale={0.1}
          scanColor="#ff9f9f"
          scanOpacity={0.4}
          enablePost
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
        />
      </div>

      <figure className="absolute inset-0 h-full w-full  opacity-10 z-[0] pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          alt="backgorund-image"
          width={1000}
          height={1000}
          className="object-cover h-full w-full"
          priority
        />
      </figure>

      <div className="relative z-[2] lg:w-[70%] w-[85%] mx-auto md:space-y-8 space-y-6 flex flex-col items-center">
        <h2 className="text-white font-bold lg:text-6xl md:text-5xl sm:text-4xl text-2xl  text-center leading-[1.3]">
          <span className="text-red-500   ">Code</span> is our craft,
          <span className="text-blue-500   "> Design</span> is our <br />
          <Shuffle
            text="Language"
            shuffleDirection="right"
            duration={1}
            animationMode="evenodd"
            shuffleTimes={1}
            ease="power3.out"
            stagger={0.03}
            threshold={0.1}
            triggerOnce={true}
            triggerOnHover={true}
            respectReducedMotion={true}
            loop={true}
            className="p-2"
          />
        </h2>
        <p className="font-medium text-white/70 text-center lg:w-[70%] mx-auto md:text-base text-xs leading-[1.8]">
          Every line of code, every curve of design — made with purpose.
        </p>

        <Link href="/contact">
          <button
            name="get-a-quote"
            className="rounded-full bg-gradient-to-tr from-primarymain/80 to-secondarymain/80 hover:bg-secondarymain ease-in-out duration-200 px-4 py-2 text-white text-sm font-medium flex items-center gap-2"
          >
            <Icon icon="stash:arrow-right-duotone" width="24" height="24" /> Get
            a Quote
          </button>
        </Link>
      </div>
      {/* <div
        className="opacity-60 md:block hidden"
        style={{ width: "100%", height: "650px", position: "absolute" }}
      >
        <Threads
          amplitude={1.8}
          distance={0.8}
          enableMouseInteraction={false}
        />
      </div> */}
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
