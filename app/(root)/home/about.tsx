"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import PrimaryButton from "@/components/button/primary-button";

const AboutUs = () => {
  return (
    <section className="overflow-hidden max-w-7xl xl:mx-auto mx-4 grid md:grid-cols-2 items-center gap-8 ">
      <figure className="h-full w-full">
        <Image
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          width={1000}
          height={1000}
          alt="logo"
          priority
          className="w-full h-full object-cover rounded-md"
        />
      </figure>
      <motion.div
        className=" space-y-3 lg:pl-10 lg:text-justify"
        initial={{ x: 80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <h3 className="uppercase font-semibold text-secondarymain  text-sm">
          About Us
        </h3>
        <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-[#0B2E5C] sm:text-4xl">
          Building Digital <span className="text-primarymain  ">Solutions</span>{" "}
          That Matter
        </h2>
        <div className="   space-y-4 sm:text-base text-sm">
          <p className="leading-[1.8] font-medium text-lighttext">
            At Nepal Tech , we are a team of innovators, strategists, and
            problem-solvers dedicated to transforming ideas into powerful
            digital solutions. Founded with a passion for technology and
            creativity, we specialize in delivering high-quality IT services
            that empower businesses to grow in the digital era. From web and
            mobile app development to cloud solutions, AI integration, and
            digital transformation consulting, we craft tailored solutions that
            combine innovation with functionality.
          </p>
        </div>

        <PrimaryButton title="Know More" href="/about" />
      </motion.div>
    </section>
  );
};

export default AboutUs;
