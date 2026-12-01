"use client";
import { motion } from "motion/react";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import PrimaryButton from "@/components/button/primary-button";
import { containerVariants, itemVariantsY } from "@/lib/motion";
import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  HeartHandshake,
  Lightbulb,
  Play,
  Target,
  TrendingUp,
  Users,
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
  { icon: BarChart3, label: "Data-Driven Strategies" },
  { icon: Lightbulb, label: "Creative Execution" },
  { icon: Target, label: "Measurable Results" },
  { icon: HeartHandshake, label: "Dedicated Support" },
];

const chartBars = [35, 50, 42, 66, 58, 82, 100];

const Hero = () => {
  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-[#081F42] via-[#0B2E5C] to-[#164B9F]">
      {/* decorations */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-secondarymain/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-primarymain/25 blur-[110px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-primarymain/15 blur-[120px]" />

      <div className="relative z-[2] mx-auto w-full max-w-7xl px-4 pb-20 pt-36 md:pt-44">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <motion.p
            variants={itemVariantsY}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/85 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primarymain opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primarymain" />
            </span>
            Web <span className="text-primarymain">•</span> Mobile{" "}
            <span className="text-primarymain">•</span> Marketing{" "}
            <span className="text-primarymain">•</span> Real Results
          </motion.p>

          <motion.h1
            variants={itemVariantsY}
            className="mt-7 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Code is our craft,
            <br />
            Design is our{" "}
            <span className="relative inline-block text-primarymain">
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
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariantsY}
            className="mt-6 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base"
          >
            Every line of code, every curve of design — made with purpose.
            Building Digital Possibilities for ambitious brands.
          </motion.p>

          <motion.div
            variants={itemVariantsY}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <span className="[&_span]:rounded-full">
              <PrimaryButton title="Contact Now" href="/contact" />
            </span>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 rounded-full border border-white/30 py-1.5 pl-1.5 pr-6 text-[15px] font-semibold text-white transition hover:bg-white hover:text-[#0B2E5C]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#0B2E5C] transition group-hover:bg-[#0B2E5C] group-hover:text-white">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              View Our Works
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariantsY}
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {heroFeatures.map((feature) => (
              <span
                key={feature.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-medium text-white/85 backdrop-blur"
              >
                <feature.icon className="h-4 w-4 text-primarymain" />
                {feature.label}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Showcase panel */}
        <motion.div
          variants={itemVariantsY}
          initial="hidden"
          animate="show"
          className="relative mx-auto mt-16 max-w-6xl"
        >
          <div className="rounded-[2rem] border border-white/15 bg-white/10 p-2 backdrop-blur">
            <div className="overflow-hidden rounded-[1.6rem]">
              <Slider {...sliderSettings}>
                {heroSlides.map((slide) => (
                  <div key={slide.src}>
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      width={1600}
                      height={1200}
                      className="h-[16rem] w-full object-cover sm:h-[22rem] lg:h-[30rem]"
                      priority={slide.src === "/web.webp"}
                    />
                  </div>
                ))}
              </Slider>
            </div>
          </div>

          {/* Floating stat card — completed projects (on the frame border) */}
          <div className="absolute -top-7 left-4 z-[3] w-44 rounded-2xl border border-secondarymain/10 bg-white p-4 shadow-[0_18px_44px_rgba(3,20,45,0.45)] sm:left-8 sm:w-48">
            <p className="text-xs font-medium text-black/50">
              Completed Projects
            </p>
            <p className="mt-1 flex items-center gap-2 text-2xl font-bold leading-none text-black">
              1,200+
              <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-green-600">
                <TrendingUp className="h-3.5 w-3.5" /> Growing
              </span>
            </p>
            <div className="mt-3 flex h-9 items-end gap-1.5">
              {chartBars.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className={`flex-1 rounded-t ${
                    index === chartBars.length - 1
                      ? "bg-primarymain"
                      : "bg-secondarymain"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Floating stat card — satisfied clients (on the frame border) */}
          <div className="absolute -bottom-7 right-4 z-[3] w-44 rounded-2xl border border-secondarymain/10 bg-white p-4 shadow-[0_18px_44px_rgba(3,20,45,0.45)] sm:right-8">
            <p className="text-xs font-medium text-black/50">
              Satisfied Clients
            </p>
            <p className="mt-1 text-2xl font-bold leading-none text-black">
              200+
            </p>
            <div className="mt-3 flex items-center gap-3">
              <span
                className="grid h-12 w-12 flex-none place-items-center rounded-full"
                style={{
                  background:
                    "conic-gradient(#D71F2B 0 68%, #164B9F 68% 88%, #DCE8F8 88% 100%)",
                }}
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-secondarymain">
                  <Users className="h-4 w-4" />
                </span>
              </span>
              <p className="text-xs leading-snug text-black/50">
                50+ Industry Sectors Served
              </p>
            </div>
          </div>

          {/* Floating tag card — current service (on the frame border) */}
          <div className="absolute -bottom-6 left-4 z-[3] hidden items-center gap-3 rounded-2xl border border-secondarymain/10 bg-white px-4 py-3 shadow-[0_18px_44px_rgba(3,20,45,0.45)] sm:left-8 md:flex">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondarymain/10 text-secondarymain">
              <TrendingUp className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-tight text-black">
                SEO Optimization
              </span>
              <span className="block text-xs text-black/50">
                Digital Marketing Service
              </span>
            </span>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Hero;
