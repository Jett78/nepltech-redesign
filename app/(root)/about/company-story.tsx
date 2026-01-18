"use client";
import Image from "next/image";
import React from "react";
import CountStats from "./count-stats";
import { motion } from "framer-motion";

const CompanyStory = () => {
  return (
    <main className=" space-y-16">
      <section className="overflow-hidden max-w-7xl xl:mx-auto mx-4 grid md:grid-cols-2 items-center gap-8 ">
        <motion.div
          className=" space-y-3"
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h3 className="uppercase font-semibold text-secondarymain  text-sm">
            About Us
          </h3>
          <h2 className="font-semibold  lg:text-4xl sm:text-3xl text-xl leading-[1.2]">
            Building Digital{" "}
            <span className="text-primarymain  ">Solutions</span> That Matter
          </h2>
          <div className="   space-y-4 sm:text-base text-sm">
            <p className="leading-[1.8] font-medium text-lighttext">
              At Nepal Tech , we are a team of innovators, strategists, and
              problem-solvers dedicated to transforming ideas into powerful
              digital solutions. Founded with a passion for technology and
              creativity, we specialize in delivering high-quality IT services
              that empower businesses to grow in the digital era. From web and
              mobile app development to cloud solutions, AI integration, and
              digital transformation consulting, we craft tailored solutions
              that combine innovation with functionality.
            </p>
          </div>
        </motion.div>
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
      </section>

      <CountStats />

      <section className="overflow-hidden max-w-7xl xl:mx-auto mx-4 grid md:grid-cols-2 items-center gap-8 ">
        <figure className="h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1589561253898-768105ca91a8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1169"
            width={1000}
            height={1000}
            alt="logo"
            loading="lazy"
            className="w-full h-full object-cover rounded-md"
          />
        </figure>
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-4"
        >
          <h3 className="uppercase font-semibold text-secondarymain  text-sm">
            Our Mission
          </h3>
          <h2 className="font-semibold  lg:text-4xl sm:text-3xl text-xl leading-[1.2]">
            Your {""}
            <span className="text-primarymain  ">Success</span> is Our Mission
          </h2>
          <div className="   space-y-4 sm:text-base text-sm">
            <p className="leading-[1.8] font-medium text-lighttext">
              Our mission is to help organizations enhance efficiency,
              scalability, and user experience through smart technology. We
              believe in long-term partnerships built on trust, transparency,
              and measurable results. With a strong focus on innovation and
              excellence, Nepal Tech continues to lead businesses toward a
              smarter, more connected future
            </p>
            <p className="leading-[1.8] font-medium text-lighttext">
              {" "}
              We aim to bridge the gap between ideas and execution — helping
              organizations harness the power of modern technology to enhance
              efficiency, connectivity, and growth.
            </p>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default CompanyStory;
