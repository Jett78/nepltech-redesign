"use client";
import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const CountStats = () => {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <main className='bg-[url("https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170")]  bg-fixed bg-cover md:h-[50vh] h-[40vh] relative'>
      <div className="bg-gradient-to-br from-black via-black/50 to-transparent absolute inset-0" />

      <div className="absolute max-w-7xl w-full xl:mx-auto px-4 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2  ">
        <div className="grid lg:grid-cols-4 md:gap-8 gap-4 grid-cols-2  rounded-lg">
          {details.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center md:gap-4 gap-2 bg-white border border-primarymain rounded-md  sm:p-8 p-4"
            >
              <h2
                className="lg:text-4xl md:text-3xl sm:text-2xl text-xl font-bold text-black"
                ref={ref}
              >
                {" "}
                {inView && (
                  <CountUp
                    start={0}
                    end={item.num}
                    duration={2}
                    suffix={item.suffix}
                  />
                )}
              </h2>
              <p className="font-medium text-lighttext md:text-base text-xs text-center">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default CountStats;
const details = [
  {
    num: 7,
    suffix: "+",
    text: "Years of Operation",
  },
  {
    num: 300,
    suffix: "+",
    text: "Skilled Professionals",
  },
  {
    num: 200,
    suffix: "+",
    text: "Satisfied Clients",
  },
  {
    num: 1200,
    suffix: "+",
    text: "Completed Projects",
  },
];
