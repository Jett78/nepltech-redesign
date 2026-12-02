"use client";
import Image from "next/image";
import React from "react";
import CountStats from "./count-stats";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Eye,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";

const missionPoints = [
  "Long-term partnerships built on trust & transparency",
  "Measurable results on every engagement",
  "Innovation & excellence in every delivery",
];

const values = [
  {
    icon: ShieldCheck,
    tint: "bg-secondarymain/10 text-secondarymain",
    title: "Trust & Transparency",
    text: "Honest pricing, clear timelines and no surprises — we say what we will do, and then we do it.",
  },
  {
    icon: TrendingUp,
    tint: "bg-primarymain/10 text-primarymain",
    title: "Measurable Results",
    text: "Every project is judged by the growth it creates: more customers, more sales, less manual work.",
  },
  {
    icon: Lightbulb,
    tint: "bg-secondarymain/10 text-secondarymain",
    title: "Innovation First",
    text: "We keep learning and adopting modern tools and practices, so your product never falls behind.",
  },
  {
    icon: HeartHandshake,
    tint: "bg-primarymain/10 text-primarymain",
    title: "Long-Term Partnership",
    text: "Launch day is the start, not the end — we stay with you as your business grows and changes.",
  },
];

const fadeUp = {
  initial: { y: 40, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  transition: { duration: 0.5, ease: "easeOut" as const },
  viewport: { once: true, amount: 0.3 },
};

const CompanyStory = () => {
  return (
    <main className="space-y-16 md:space-y-24">
      {/* Page hero */}
      <section className="bg-gradient-to-br from-[#0B2E5C] via-secondarymain to-[#0B2E5C] py-16 md:py-24">
        <div className="mx-4 max-w-7xl xl:mx-auto">
          <motion.div {...fadeUp} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
              About Us
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl">
              Building Digital{" "}
              <span className="text-red-300">Solutions</span> That Matter
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75">
              Nepal Tech Innovations is a Kathmandu-based IT company helping
              businesses grow with websites, mobile apps, software and digital
              marketing — designed, built and supported under one roof.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who we are */}
      <section className="mx-4 grid max-w-7xl items-center gap-12 md:grid-cols-2 xl:mx-auto">
        <motion.div {...fadeUp} className="space-y-5">
          <span className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
            Who We Are
          </span>
          <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-[#0B2E5C] sm:text-4xl">
            Innovators, Strategists &{" "}
            <span className="text-primarymain">Problem-Solvers</span>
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

        <motion.div {...fadeUp} className="relative">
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
        </motion.div>
      </section>

      <CountStats />

      {/* Mission & Vision */}
      <section className="mx-4 max-w-7xl xl:mx-auto">
        <motion.div {...fadeUp} className="text-center">
          <span className="inline-block rounded-full bg-primarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primarymain">
            What Drives Us
          </span>
          <h2 className="mt-5 text-3xl font-extrabold text-[#0B2E5C] sm:text-4xl">
            Our Mission & <span className="text-primarymain">Vision</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <motion.div
            {...fadeUp}
            className="rounded-3xl border border-secondarymain/15 bg-[#F4F8FE] p-7 sm:p-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondarymain text-white">
              <Target className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-extrabold text-[#0B2E5C]">
              Our Mission
            </h3>
            <p className="mt-3 text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
              Our mission is to help organizations enhance efficiency,
              scalability, and user experience through smart technology. We
              believe in long-term partnerships built on trust, transparency,
              and measurable results. With a strong focus on innovation and
              excellence, Nepal Tech continues to lead businesses toward a
              smarter, more connected future.
            </p>
            <p className="mt-3 text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
              We aim to bridge the gap between ideas and execution — helping
              organizations harness the power of modern technology to enhance
              efficiency, connectivity, and growth.
            </p>
            <ul className="mt-5 space-y-3">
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

          <motion.div
            {...fadeUp}
            className="rounded-3xl border border-primarymain/15 bg-[#FDF3F4] p-7 sm:p-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primarymain text-white">
              <Eye className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-extrabold text-[#0B2E5C]">
              Our Vision
            </h3>
            <p className="mt-3 text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
              Our vision is to see every Nepali business — from a local shop
              in Khumaltar to enterprises across the country — competing and
              winning in the digital world, powered by technology that is
              beautiful, reliable and made right here in Nepal.
            </p>
            <p className="mt-3 text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
              We are building toward a future where going digital is simple
              and affordable for everyone: one trusted team for your website,
              your app, your software and your marketing — so you can focus
              on running your business while we handle the technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core values */}
      <section className="mx-4 max-w-7xl xl:mx-auto">
        <motion.div {...fadeUp}>
          <span className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
            Core Values
          </span>
          <h2 className="mt-5 text-3xl font-extrabold text-[#0B2E5C] sm:text-4xl">
            How We Work, <span className="text-primarymain">Every Day</span>
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.45,
                ease: "easeOut",
                delay: i * 0.08,
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="rounded-3xl border border-zinc-200 bg-white p-6 transition-colors duration-300 hover:border-secondarymain/40 sm:p-7"
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${value.tint}`}
              >
                <value.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0B2E5C]">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-lighttext">
                {value.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default CompanyStory;
