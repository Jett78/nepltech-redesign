"use client";
import { containerVariants, itemVariantsY } from "@/lib/motion";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useSiteSetting } from "@/lib/use-site-setting";
import { telHref } from "@/constants/site-defaults";
import { ABOUT_DEFAULTS, mergeAboutPage } from "@/constants/about-defaults";
import { aboutPageService } from "@/services/about-page-service";
import { AboutPageContent } from "@/types/about-page";

const Cta = () => {
  const { setting } = useSiteSetting();
  const [content, setContent] = useState<AboutPageContent>(ABOUT_DEFAULTS);

  useEffect(() => {
    let cancelled = false;
    aboutPageService
      .fetchAboutPage()
      .then((saved) => {
        if (!cancelled && saved) setContent(mergeAboutPage(saved));
      })
      .catch(() => {
        // keep the default content
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-zinc-200 bg-white"
      >
        <div className="grid md:grid-cols-2">
          {/* Text column */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <motion.p
              variants={itemVariantsY}
              className="text-sm font-semibold text-primarymain"
            >
              {content.ctaEyebrow}
            </motion.p>

            <motion.h2
              variants={itemVariantsY}
              className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-gray-800 sm:text-4xl"
            >
              {content.ctaTitle}
            </motion.h2>

            <motion.p
              variants={itemVariantsY}
              className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 md:text-base"
            >
              {content.ctaDescription}
            </motion.p>

            <motion.div
              variants={itemVariantsY}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href={content.ctaButtonLink}
                className="inline-flex items-center justify-center rounded-lg bg-primarymain px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b81a24]"
              >
                {content.ctaButtonText}
              </Link>
              <Link
                href={telHref(setting.phoneNumber)}
                className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-7 py-3.5 text-sm font-semibold text-gray-800 transition hover:bg-zinc-50"
              >
                {setting.phoneNumber}
              </Link>
            </motion.div>
          </div>

          {/* Photo column */}
          <motion.figure variants={itemVariantsY} className="relative">
            <Image
              src={content.ctaImage}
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
