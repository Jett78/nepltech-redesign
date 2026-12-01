"use client";
import { containerVariants, itemVariantsY } from "@/lib/motion";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Cta = () => {
  return (
    <section className="bg-secondarymain px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl rounded-[2rem] border border-white/30 bg-white/15 p-2"
      >
        <div className="grid overflow-hidden rounded-[1.6rem] bg-white md:grid-cols-2">
          {/* Text column */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <motion.p
              variants={itemVariantsY}
              className="text-sm font-semibold text-primarymain"
            >
              Let&apos;s Work Together
            </motion.p>

            <motion.h2
              variants={itemVariantsY}
              className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0B2E5C] sm:text-4xl"
            >
              Ready to Build Your Next Digital Product?
            </motion.h2>

            <motion.p
              variants={itemVariantsY}
              className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 md:text-base"
            >
              Tell us about your project — we&apos;ll get back to you with a
              plan, a timeline and honest pricing. The consultation is free.
            </motion.p>

            <motion.div
              variants={itemVariantsY}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-primarymain px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b81a24]"
              >
                Contact Now
              </Link>
              <Link
                href="tel:015922332"
                className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-7 py-3.5 text-sm font-semibold text-[#0B2E5C] transition hover:bg-zinc-50"
              >
                01-5922332
              </Link>
            </motion.div>
          </div>

          {/* Photo column */}
          <motion.figure variants={itemVariantsY} className="relative">
            <Image
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              width={1000}
              height={1000}
              alt="Nepal Tech Innovations team collaborating"
              loading="lazy"
              className="h-64 w-full object-cover sm:h-80 md:h-full"
            />
          </motion.figure>
        </div>
      </motion.div>
    </section>
  );
};

export default Cta;
