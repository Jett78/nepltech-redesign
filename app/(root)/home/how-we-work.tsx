"use client";

import { motion } from "motion/react";
import Image from "next/image";
import React from "react";

type Step = {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
};

const steps: Step[] = [
  {
    title: "Planning",
    body: "We learn your business, customers and goals, research your market, and agree on scope, timeline and cost upfront — no surprises later.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Planning a project with the Nepal Tech team",
  },
  {
    title: "Designing",
    body: "We design the full interface in your brand's colours — every screen and every detail — and refine it with you until you approve it.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Designing an interface in brand colours",
  },
  {
    title: "Development",
    body: "Our developers build it with clean, fast, scalable code, sharing progress demos as we go and testing on phones, tablets and desktops.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Developing the product with clean code",
  },
  {
    title: "Launch & Support",
    body: "We deploy, double-check everything live and hand the product over — then stay available for updates and support as you grow.",
    image:
      "https://images.unsplash.com/photo-1766066014237-00645c74e9c6?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "The team launching and supporting the product",
  },
];

const HowWeWork = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <span className="mx-auto flex w-fit items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
        <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
        How We Work
      </span>
      <h2 className="mt-5 text-center text-3xl font-extrabold text-gray-800 sm:text-4xl">
        From Idea to <span className="text-primarymain">Launch</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-lighttext">
        A simple, transparent process — you always know what is happening with
        your project and what comes next.
      </p>
      <span className="mx-auto mt-6 flex w-fit gap-1.5">
        <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
        <span className="h-1.5 w-5 rounded-full bg-primarymain" />
      </span>

      <div className="relative mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {/* Connector line across the step badges (desktop) */}
        <span className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-secondarymain/25 xl:block" />

        {steps.map((step, i) => (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.12, ease: "easeOut" }}
            className={`group relative overflow-hidden rounded-[1.75rem] border border-secondarymain/15 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-secondarymain/40 ${
              i % 2 === 1 ? "xl:mt-10" : ""
            }`}
          >
            {/* Step badge + ghost number */}
            <div className="relative flex items-start justify-between">
              <span className="z-10 grid h-14 w-14 place-items-center rounded-2xl bg-secondarymain text-lg font-extrabold text-white ring-8 ring-white transition duration-300 group-hover:bg-primarymain">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="select-none text-6xl font-extrabold leading-none text-secondarymain/10">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-extrabold tracking-tight text-gray-800">
              {step.title}
            </h3>
            <p className="mt-2.5 text-sm leading-[1.8] text-lighttext">
              {step.body}
            </p>

            <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <Image
                src={step.image}
                alt={step.imageAlt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* Bottom accent */}
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-secondarymain to-primarymain transition-transform duration-300 group-hover:scale-x-100" />
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default HowWeWork;
