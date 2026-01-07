"use client";
import { containerVariants, itemVariantsY } from "@/lib/motion";
import React from "react";
import { motion } from "framer-motion";
import PrimaryButton from "@/components/button/primary-button";

const Cta = () => {
  return (
    <div className='bg-[url("https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170")] bg-fixed  bg-cover  md:h-[28em] h-[20em]  relative'>
      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#c4c4c4_1px,#efefef11_1px)] bg-[size:8px_8px]" />
      <div className="bg-gradient-to-br from-red-600/60 to-blue-600/60  absolute inset-0" />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="text-white z-[1] w-full lg:w-[50%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center space-y-6 flex flex-col items-center"
      >
        <motion.h2
          variants={itemVariantsY}
          className="md:text-5xl sm:text-4xl text-2xl font-bold leading-[1.2]"
        >
          Ready to Transform your Scheduling?
        </motion.h2>
        <motion.p variants={itemVariantsY} className="md:text-base text-sm">
          We are ready to help you achieve your goals
        </motion.p>

        <motion.div variants={itemVariantsY} className="flex justify-center ">
          <PrimaryButton title="Contact now" href="/contact" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Cta;
