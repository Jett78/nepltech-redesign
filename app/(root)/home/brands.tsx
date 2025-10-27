"use client";
import Image from "next/image";
import React from "react";
import { motion, Variants } from "motion/react";

const Brands = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const logoVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <main className="bg-secondarymain relative md:py-16 py-8">
      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#6767671f_1px,#f3f3f311_1px)] bg-[size:8px_8px]" />

      <div className="max-w-7xl xl:mx-auto mx-4 relative z-[1]">
        <div className="flex flex-col justify-center items-center">
          <h2 className="lg:text-4xl sm:text-3xl text-2xl font-bold text-center text-white">
            Trusted by Leading {""}
            <span className="  ">Brands</span>{" "}
          </h2>
          <p className=" text-white/80 mt-2 text-center sm:text-base text-sm">
            We’re proud to have collaborated with a diverse range of
            brands—helping them bring their ideas to life.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-6 sm:grid-cols-5 grid-cols-3 gap-6 md:mt-16 mt-8"
        >
          {brandsdata.map((item, index) => (
            <motion.div
              key={index}
              variants={logoVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="bg-white ease-in-out duration-100 hover:scale-105 px-4 py-2 rounded-md"
            >
              <Image
                src={item.img}
                height={300}
                width={300}
                alt="brand"
                className="w-26 mx-auto h-20 object-contain"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
};

export default Brands;

const brandsdata = [
  {
    img: "/brands/la.webp",
  },
  {
    img: "/brands/biolife.webp",
  },
  {
    img: "/brands/katunje.webp",
  },
  {
    img: "/brands/garment.webp",
  },
  {
    img: "/brands/young.webp",
  },
  {
    img: "/brands/news.webp",
  },
  {
    img: "/brands/korean.webp",
  },
  {
    img: "/brands/ehealthy.png",
  },
  {
    img: "/brands/ascend.png",
  },
  {
    img: "/brands/biolife.webp",
  },
  {
    img: "/brands/la.webp",
  },
  {
    img: "/brands/biolife.webp",
  },
  {
    img: "/brands/katunje.webp",
  },
  {
    img: "/brands/garment.webp",
  },
  {
    img: "/brands/young.webp",
  },
  {
    img: "/brands/news.webp",
  },
  {
    img: "/brands/korean.webp",
  },
  {
    img: "/brands/ehealthy.png",
  },
  {
    img: "/brands/ascend.png",
  },
  {
    img: "/brands/biolife.webp",
  },
  {
    img: "/brands/korean.webp",
  },
  {
    img: "/brands/ehealthy.png",
  },
  {
    img: "/brands/ascend.png",
  },
  {
    img: "/brands/biolife.webp",
  },
];
