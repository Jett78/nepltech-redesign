"use client";
import { containerVariants, itemVariantsY } from "@/lib/motion";
import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const CountStats = () => {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <main className='bg-[url("https://images.unsplash.com/photo-1526007294207-6a0c9d171fdf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1169")]  bg-fixed bg-cover md:h-[50vh] h-[40vh] relative'>
      <div className="bg-gradient-to-br from-red-600/50 to-blue-600/50  absolute inset-0" />

      <div className="absolute max-w-7xl w-full xl:mx-auto px-4 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2  ">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid lg:grid-cols-4 md:gap-8 gap-4 grid-cols-2  rounded-lg"
        >
          {details.map((item, index) => (
            <motion.div
              variants={itemVariantsY}
              key={index}
              className="flex flex-col items-center justify-center md:gap-4 gap-2 bg-white  rounded-md  sm:p-8 p-4"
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
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* bottom svg */}
      <div className="absolute bottom-0 h-4 md:h-10 w-full overflow-hidden leading-none">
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
    </main>
  );
};

export default CountStats;
const details = [
  {
    num: 4,
    suffix: "+",
    text: "Years of Operation",
  },
  {
    num: 50,
    suffix: "+",
    text: "Industry Sectors Served",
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
