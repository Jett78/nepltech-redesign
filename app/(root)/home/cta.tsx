"use client";
import { containerVariants, itemVariantsY } from "@/lib/motion";
import React from "react";
import { motion } from "framer-motion";
import PrimaryButton from "@/components/button/primary-button";
import { Icon } from "@iconify/react";
import Link from "next/link";

const stats = [
  { icon: "mdi:check-circle-outline", label: "1,200+ Completed Projects" },
  { icon: "mdi:account-heart-outline", label: "200+ Satisfied Clients" },
  { icon: "mdi:briefcase-outline", label: "50+ Industry Sectors" },
];

const Cta = () => {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B2E5C] via-secondarymain to-[#061A33] px-6 py-14 text-center text-white sm:px-12 md:py-20"
      >
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondarymain via-[#3E7CB1] to-primarymain" />
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border-[30px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full border-[36px] border-white/5" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.13)_1px,transparent_1px)] bg-[size:22px_22px] opacity-40" />

        <div className="relative flex flex-col items-center">
          <motion.span
            variants={itemVariantsY}
            className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-white"
          >
            Let&apos;s Work Together
          </motion.span>

          <motion.h2
            variants={itemVariantsY}
            className="mt-6 max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl"
          >
            Ready to Build Your Next Digital Product?
          </motion.h2>

          <motion.span variants={itemVariantsY} className="mt-6 flex gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-primarymain" />
            <span className="h-1.5 w-5 rounded-full bg-white/50" />
          </motion.span>

          <motion.p
            variants={itemVariantsY}
            className="mt-6 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base"
          >
            Tell us about your project — we&apos;ll get back to you with a
            plan, a timeline and honest pricing. The consultation is free.
          </motion.p>

          <motion.div
            variants={itemVariantsY}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <span className="[&_a]:rounded-full">
              <PrimaryButton title="Contact Now" href="/contact" />
            </span>
            <Link
              href="tel:015922332"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/15"
            >
              <Icon icon="fluent:call-48-regular" width="20" height="20" />
              01-5922332
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariantsY}
            className="mt-11 flex flex-wrap items-center justify-center gap-x-9 gap-y-3 border-t border-white/10 pt-7 text-sm text-white/75"
          >
            {stats.map((stat) => (
              <span key={stat.label} className="inline-flex items-center gap-2">
                <Icon
                  icon={stat.icon}
                  width="19"
                  height="19"
                  className="text-primarymain"
                />
                {stat.label}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Cta;
