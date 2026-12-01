"use client";
import Image from "next/image";
import React from "react";
import CountStats from "./count-stats";
import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";

const missionPoints = [
  "Long-term partnerships built on trust & transparency",
  "Measurable results on every engagement",
  "Innovation & excellence in every delivery",
];

const CompanyStory = () => {
  return (
    <main className="space-y-16 md:space-y-20">
      {/* Intro — who we are */}
      <section className="bg-[#F4F8FE] py-14 md:py-20">
        <div className="mx-4 grid max-w-7xl items-center gap-12 md:grid-cols-2 xl:mx-auto">
          <motion.div
            className="space-y-5"
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <span className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
              About Us
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-[#0B2E5C] sm:text-4xl">
              Building Digital{" "}
              <span className="text-primarymain">Solutions</span> That Matter
            </h2>
            <span className="flex gap-1.5">
              <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
              <span className="h-1.5 w-5 rounded-full bg-primarymain" />
            </span>
            <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
              At Nepal Tech , we are a team of innovators, strategists, and
              problem-solvers dedicated to transforming ideas into powerful
              digital solutions. Founded with a passion for technology and
              creativity, we specialize in delivering high-quality IT services
              that empower businesses to grow in the digital era. From web and
              mobile app development to cloud solutions, AI integration, and
              digital transformation consulting, we craft tailored solutions
              that combine innovation with functionality.
            </p>
          </motion.div>

          <div className="relative">
            <span className="absolute -right-4 -top-4 h-full w-full rounded-[1.75rem] border-2 border-secondarymain/20" />
            <figure className="relative h-full w-full">
              <Image
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
                width={1000}
                height={1000}
                alt="Nepal Tech Innovations team at work"
                priority
                className="h-full w-full rounded-[1.75rem] object-cover"
              />
            </figure>
            <div className="absolute -bottom-6 right-6 flex items-center gap-3 rounded-2xl border border-secondarymain/10 bg-white px-4 py-3 shadow-[0_18px_44px_rgba(8,42,92,0.16)]">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primarymain/10 text-primarymain">
                <Award className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold leading-tight text-[#0B2E5C]">
                  4+ Years
                </span>
                <span className="block text-xs text-zinc-500">
                  of Operation in Nepal
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <CountStats />

      {/* Mission */}
      <section className="mx-4 grid max-w-7xl items-center gap-12 md:grid-cols-2 xl:mx-auto">
        <div className="relative">
          <span className="absolute -left-4 -top-4 h-full w-full rounded-[1.75rem] border-2 border-primarymain/25" />
          <figure className="relative h-full w-full">
            <Image
              src="https://images.unsplash.com/photo-1589561253898-768105ca91a8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1169"
              width={1000}
              height={1000}
              alt="Our mission at Nepal Tech Innovations"
              loading="lazy"
              className="h-full w-full rounded-[1.75rem] object-cover"
            />
          </figure>
        </div>

        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-5"
        >
          <span className="inline-block rounded-full bg-primarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primarymain">
            Our Mission
          </span>
          <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-[#0B2E5C] sm:text-4xl">
            Your <span className="text-primarymain">Success</span> is Our
            Mission
          </h2>
          <span className="flex gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
            <span className="h-1.5 w-5 rounded-full bg-primarymain" />
          </span>
          <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
            Our mission is to help organizations enhance efficiency,
            scalability, and user experience through smart technology. We
            believe in long-term partnerships built on trust, transparency, and
            measurable results. With a strong focus on innovation and
            excellence, Nepal Tech continues to lead businesses toward a
            smarter, more connected future
          </p>
          <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
            We aim to bridge the gap between ideas and execution — helping
            organizations harness the power of modern technology to enhance
            efficiency, connectivity, and growth.
          </p>
          <ul className="space-y-3 pt-1">
            {missionPoints.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm font-semibold text-[#0B2E5C]"
              >
                <CheckCircle2 className="h-5 w-5 flex-none text-primarymain" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>
    </main>
  );
};

export default CompanyStory;
