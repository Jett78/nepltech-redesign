"use client";
import { containerVariants, itemVariantsY } from "@/lib/motion";
import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const CountStats = () => {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <main className="relative overflow-hidden bg-gradient-to-br from-[#0B2E5C] to-[#164B9F]">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondarymain via-[#3E7CB1] to-primarymain" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.13)_1px,transparent_1px)] bg-[size:22px_22px] opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[30px] border-white/5" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[36px] border-white/5" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-y-10 lg:grid-cols-4"
        >
          {details.map((item, index) => (
            <motion.div
              variants={itemVariantsY}
              key={index}
              className={`flex flex-col items-center justify-center gap-2 px-4 text-center ${
                index > 0 ? "lg:border-l lg:border-white/15" : ""
              }`}
            >
              <h2
                className="text-4xl font-extrabold tracking-tight text-white md:text-5xl"
                ref={ref}
              >
                {inView && (
                  <CountUp start={0} end={item.num} duration={2} />
                )}
                <span className="text-primarymain">{item.suffix}</span>
              </h2>
              <p className="text-xs font-medium text-white/70 md:text-sm">
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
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
