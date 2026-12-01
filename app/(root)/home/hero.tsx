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
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const heroSlides = [
  { src: "/web.webp", alt: "Web development service" },
  { src: "/digital-marketting.webp", alt: "Digital marketing service" },
  { src: "/seo.webp", alt: "SEO service" },
];

const sliderSettings = {
  infinite: true,
  speed: 700,
  slidesToShow: 1,
  swipt: false,
  draggable: false,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3200,
  arrows: false,
  pauseOnHover: false,
  touchMove: false,
  dots: false,
};

const heroFeatures = [
  { icon: BarChart3, label: "Data-Driven Strategies", tint: "blue" },
  { icon: Lightbulb, label: "Creative Execution", tint: "red" },
  { icon: Target, label: "Measurable Results", tint: "red" },
  { icon: HeartHandshake, label: "Dedicated Support", tint: "blue" },
] as const;

const Hero = () => {
  return (
    <main className="relative overflow-hidden bg-white">
      <div className="relative z-[2] mx-auto grid w-full max-w-7xl items-center gap-14 px-4 pb-24 pt-36 md:grid-cols-2 md:pt-44 lg:gap-10">
        {/* Left — text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative"
        >
          <motion.p
            variants={itemVariantsX}
            className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-secondarymain"
          >
            Web • Mobile • Marketing • Real Results
          </motion.p>

          <motion.h1
            variants={itemVariantsX}
            className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0B2E5C] sm:text-5xl lg:text-[3.6rem]"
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
            className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-500 md:text-base"
          >
            Every line of code, every curve of design — made with purpose.
            Building Digital Possibilities for ambitious brands.
          </motion.p>

          <motion.div
            variants={itemVariantsX}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-primarymain px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b81a24]"
            >
              Contact Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 rounded-lg border border-zinc-200 bg-white py-2 pl-6 pr-2 text-sm font-semibold text-[#0B2E5C] transition hover:bg-zinc-50"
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
            className="mt-10 flex flex-wrap gap-2.5 lg:hidden"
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
          className="relative"
        >
          {/* soft blob + dot grids + scattered decorations */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(215,31,43,0.10)_0%,rgba(22,75,159,0.10)_45%,transparent_70%)]" />
          <div className="pointer-events-none absolute -left-4 top-2 h-24 w-24 bg-[radial-gradient(rgba(22,75,159,0.35)_1.5px,transparent_1.5px)] bg-[size:12px_12px]" />
          <div className="pointer-events-none absolute -bottom-4 right-16 h-24 w-24 bg-[radial-gradient(rgba(215,31,43,0.35)_1.5px,transparent_1.5px)] bg-[size:12px_12px]" />
          <span className="pointer-events-none absolute -top-3 right-24 text-xl font-bold text-primarymain/60">
            ×
          </span>
          <span className="pointer-events-none absolute bottom-16 -left-3 text-lg font-bold text-secondarymain/60">
            +
          </span>
          <span className="pointer-events-none absolute right-6 top-16 h-3.5 w-3.5 rounded-full border-2 border-primarymain/50" />
          <span className="pointer-events-none absolute bottom-4 left-24 h-2.5 w-2.5 rounded-full bg-secondarymain/50" />

          <div className="relative mx-auto max-w-[35rem] lg:mr-14">
            <Slider {...sliderSettings}>
              {heroSlides.map((slide) => (
                <div key={slide.src} className="px-1">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={1600}
                    height={1200}
                    className="h-[20rem] w-full rounded-[1.75rem] object-cover lg:h-[25rem]"
                    priority={slide.src === "/web.webp"}
                  />
                </div>
              ))}
            </Slider>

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
                    <span className="whitespace-nowrap text-[13px] font-semibold text-[#0B2E5C]">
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
