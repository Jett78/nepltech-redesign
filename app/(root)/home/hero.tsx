"use client";
import { motion } from "motion/react";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { containerVariants, itemVariantsX } from "@/lib/motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  HeartHandshake,
  Lightbulb,
  Play,
  Target,
} from "lucide-react";
const heroFeatures = [
  { icon: BarChart3, label: "Data-Driven Strategies", tint: "blue" },
  { icon: Lightbulb, label: "Creative Execution", tint: "red" },
  { icon: Target, label: "Measurable Results", tint: "red" },
  { icon: HeartHandshake, label: "Dedicated Support", tint: "blue" },
] as const;

const Hero = () => {
  return (
    <main className="relative overflow-hidden bg-white dark:bg-zinc-950">
      <div className="relative z-[2] mx-auto grid w-full max-w-7xl items-center gap-14 px-4 pb-24 pt-36 md:grid-cols-2 md:pt-32 lg:gap-10">
        {/* Left — text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative text-center md:text-left"
        >
          <motion.p
            variants={itemVariantsX}
            className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gray-800"
          >
            Web • Mobile • Marketing • Real Results
          </motion.p>

          <motion.h1
            variants={itemVariantsX}
            className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-gray-800 sm:text-5xl lg:text-[3.6rem]"
          >
            Code is our craft,
            <br />
            Design is our
            <br />
            <span className="relative inline-block pb-4 text-primarymain">
              <LayoutTextFlip
                text=" "
                words={[
                  "Innovation",
                  "Identity",
                  "Signature",
                  "Expertise",
                  "Imagination",
                  "Expression",
                  "Art",
                  "Vision",
                ]}
              />
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 240 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 10 C 70 2, 150 13, 236 5"
                  stroke="#D71F2B"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariantsX}
            className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-zinc-500 md:text-base md:mx-0"
          >
            Every line of code, every curve of design — made with purpose.
            Building Digital Possibilities for ambitious brands.
          </motion.p>

          <motion.div
            variants={itemVariantsX}
            className="mt-9 flex  items-center justify-center gap-3.5 md:justify-start"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-primarymain px-4 md:px-7  py-3.5 text-sm font-semibold text-white transition hover:bg-[#b81a24]"
            >
              Contact Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 whitespace-nowrap rounded-lg border border-zinc-200 bg-white py-2 pl-6 pr-2 text-sm font-semibold text-gray-800 transition hover:bg-zinc-50"
            >
              View Our Works
              <span className="grid h-9 w-9 place-items-center rounded-full border border-secondarymain/30 text-secondarymain transition group-hover:bg-secondarymain group-hover:text-white">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </span>
            </Link>
          </motion.div>

          {/* Features as chips on smaller screens (the pill stack takes over on lg) */}
          <motion.div
            variants={itemVariantsX}
            className="mt-10 sm:flex hidden flex-wrap justify-center gap-2.5 md:justify-start lg:hidden "
          >
            {heroFeatures.map((feature) => (
              <span
                key={feature.label}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-[13px] font-medium text-zinc-600"
              >
                <feature.icon
                  className={`h-4 w-4 ${
                    feature.tint === "red"
                      ? "text-primarymain"
                      : "text-secondarymain"
                  }`}
                />
                {feature.label}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — visual */}
        <motion.div
          variants={itemVariantsX}
          initial="hidden"
          animate="show"
          className="relative hidden md:block"
        >
          {/* soft blob + ring + dot grids + scattered decorations */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(215,31,43,0.14)_0%,rgba(22,75,159,0.12)_48%,transparent_72%)]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[27rem] w-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondarymain/15" />
          <div className="pointer-events-none absolute -left-4 top-2 h-28 w-28 bg-[radial-gradient(rgba(22,75,159,0.45)_1.5px,transparent_1.5px)] bg-[size:12px_12px]" />
          <div className="pointer-events-none absolute -bottom-4 right-16 h-28 w-28 bg-[radial-gradient(rgba(215,31,43,0.45)_1.5px,transparent_1.5px)] bg-[size:12px_12px]" />
          <div className="pointer-events-none absolute -right-2 top-10 h-20 w-20 bg-[radial-gradient(rgba(22,75,159,0.4)_1.5px,transparent_1.5px)] bg-[size:11px_11px]" />
          <span className="pointer-events-none absolute -top-3 right-24 text-xl font-bold text-primarymain/60">
            ×
          </span>
          <span className="pointer-events-none absolute bottom-16 -left-3 text-lg font-bold text-secondarymain/60">
            +
          </span>
          <span className="pointer-events-none absolute right-6 top-16 h-3.5 w-3.5 rounded-full border-2 border-primarymain/50" />
          <span className="pointer-events-none absolute bottom-4 left-24 h-2.5 w-2.5 rounded-full bg-secondarymain/50" />

          <div className="relative mx-auto max-w-[35rem] lg:mr-14">
            <Image
              src="/megaphone.png"
              alt="Nepal Tech Innovations — digital marketing megaphone"
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 768px) 80vw, 560px"
              quality={80}
              className="h-auto w-full animate-gentle-bounce object-contain drop-shadow-2xl"
            />

            {/* Floating pill stack — joined by a dotted line */}
            <div className="absolute -right-16 top-1/2 z-[3] hidden -translate-y-1/2 lg:block">
              <span className="absolute bottom-6 left-1/2 top-6 border-l-2 border-dotted border-zinc-300" />
              <div className="relative flex flex-col gap-4">
                {heroFeatures.map((feature) => (
                  <span
                    key={feature.label}
                    className="inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-5 shadow-[0_10px_30px_rgba(8,42,92,0.14)]"
                  >
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full ${
                        feature.tint === "red"
                          ? "bg-primarymain/10 text-primarymain"
                          : "bg-secondarymain/10 text-secondarymain"
                      }`}
                    >
                      <feature.icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="whitespace-nowrap text-[13px] font-semibold text-gray-800">
                      {feature.label}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Hero;
