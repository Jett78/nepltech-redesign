"use client";
import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const CountStats = () => {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <div className="max-w-7xl xl:mx-auto mx-4">
      <div className="grid lg:grid-cols-4 gap-8 grid-cols-2  rounded-lg">
        {details.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center gap-4 bg-zinc-100 shadow-sm md:p-8 p-2"
          >
            <h2
              className="lg:text-4xl md:text-3xl sm:text-2xl text-xl font-bold text-gradient"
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
            <p className="font-medium md:text-base text-xs text-center">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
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
