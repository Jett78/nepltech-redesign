"use client";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

const WhoWeAre = () => {
  return (
    <section className="max-w-7xl xl:mx-auto mx-4 grid md:grid-cols-2 items-center gap-8 ">
      <motion.div
        className=" space-y-3"
        initial={{ x: -80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <h3 className="uppercase font-semibold text-primarymain md:text-base text-sm">
          Who we are
        </h3>
        <h2 className="font-semibold lg:text-4xl sm:text-3xl text-2xl leading-[1.2]">
          Building Digital <span className="text-gradient  ">Solutions</span>{" "}
          That Matter
        </h2>
        <div className="  text-lighttext space-y-4 sm:text-lg text-base">
          <p className="leading-[1.5]">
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

        <Link href="/about">
          <button
            name="know-more"
            className="rounded-full bg-secondarymain/80 hover:bg-secondarymain ease-in-out duration-200 px-4 py-2 text-white text-sm font-medium flex items-center gap-2"
          >
            <Icon icon="stash:arrow-right-duotone" width="24" height="24" />
            Know More
          </button>
        </Link>
      </motion.div>
      <motion.figure
        className="h-full w-full"
        initial={{ x: 80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <Image
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          width={1000}
          height={1000}
          alt="logo"
          className="w-full h-full object-cover"
        />
      </motion.figure>
    </section>
  );
};

export default WhoWeAre;
