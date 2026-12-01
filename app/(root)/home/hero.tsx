"use client";
import { motion } from "motion/react";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import PrimaryButton from "@/components/button/primary-button";
import { containerVariants, itemVariantsX } from "@/lib/motion";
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
const FloatingTag = ({
  text,
  className,
}: {
  text: string;
  className: string;
}) => {
  return (
    <motion.div
      className={`absolute z-4 px-4 py-2 rounded-full 
      bg-white/80 backdrop-blur text-sm font-medium 
      text-black shadow-lg ${className}`}
      animate={{ y: [0, 0, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.1 }}
    >
      {text}
    </motion.div>
  );
};

const AnimatedLines = () => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1200 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Line 1 */}
      <motion.path
        d="M0 300 C 300 200, 600 400, 1200 250"
        stroke="url(#grad1)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 3, ease: "easeInOut" }}
      />

      {/* Line 2 */}
      <motion.path
        d="M0 350 C 400 500, 800 100, 1200 300"
        stroke="url(#grad2)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.4 }}
        transition={{ duration: 4, ease: "easeInOut", delay: 0.5 }}
      />

      <defs>
        <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>

        <linearGradient id="grad2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
    </svg>
  );
};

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
    <main className="relative overflow-hidden bg-[#F4F8FE]">
      <figure>
        <Image
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Slide 1"
          width={1000}
          height={1000}
          className="h-full w-full object-cover absolute top-0 opacity-[0.07]"
        />
        <div className="z-0 pointer-events-none bg-secondarymain/5 absolute h-full w-full inset-0" />
      </figure>

      <div className="relative z-[2] mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-24 pt-36 md:grid-cols-2 md:pt-44">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative"
        >
          <motion.p
            variants={itemVariantsX}
            className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-black/50 md:text-start"
          >
            Web <span className="text-primarymain">•</span> Mobile{" "}
            <span className="text-primarymain">•</span> Marketing{" "}
            <span className="text-primarymain">•</span> Real Results
          </motion.p>

          <motion.h2
            variants={itemVariantsX}
            className="mt-5 text-center text-3xl font-bold leading-[1.12] text-black sm:text-4xl lg:text-[3.4rem] md:text-start"
          >
            <span className="text-secondarymain">Code</span> is our craft,
            <span className="text-black">
              <br /> Design
            </span>{" "}
            is our <br />{" "}
            <motion.span
              variants={itemVariantsX}
              className="mt-3 inline-block text-3xl text-primarymain sm:text-4xl lg:text-[3.4rem]"
            >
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
            </motion.span>
          </motion.h2>

          <motion.p
            variants={itemVariantsX}
            className="mt-6 max-w-lg text-center text-sm text-black/70 md:text-start md:text-base"
          >
            Every line of code, every curve of design — made with purpose.
            Building Digital Possibilities for ambitious brands.
          </motion.p>

          <motion.div
            variants={itemVariantsX}
            className="mt-9 flex flex-wrap items-center justify-center gap-5 md:justify-start"
          >
            <span className="[&_span]:rounded-full [&_span]:px-7 [&_span]:py-3">
              <PrimaryButton title="Contact Now" href="/contact" />
            </span>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 text-[15px] font-semibold text-black"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-secondarymain/25 bg-white text-secondarymain transition group-hover:bg-secondarymain group-hover:text-white">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              View Our Works
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariantsX}
            className="mt-12 grid grid-cols-2 gap-5 border-t border-secondarymain/10 pt-7 sm:grid-cols-4"
          >
            {heroFeatures.map((feature) => (
              <div key={feature.label} className="flex items-start gap-2.5">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-secondarymain/10 text-secondarymain">
                  <feature.icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-[13px] font-medium leading-snug text-black/80">
                  {feature.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariantsX}
          initial="hidden"
          animate="show"
          className="relative z-[2] hidden w-full md:block"
        >
          <div className="relative mx-auto max-w-[35rem]">
            <Slider {...sliderSettings}>
              {heroSlides.map((slide) => (
                <div key={slide.src} className="px-2">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={1600}
                    height={1200}
                    className="h-[21em] w-full rounded-[1.75rem] object-cover shadow-xl lg:h-[26em]"
                    priority={slide.src === "/webd.jpeg"}
                  />
                </div>
              ))}
            </Slider>

            {/* Floating stat card — completed projects */}
            <div className="absolute -left-8 bottom-16 z-[3] w-48 rounded-2xl bg-white p-4 shadow-[0_18px_44px_rgba(8,42,92,0.16)]">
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

            {/* Floating stat card — satisfied clients */}
            <div className="absolute -right-4 top-6 z-[3] w-44 rounded-2xl bg-white p-4 shadow-[0_18px_44px_rgba(8,42,92,0.16)]">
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

            {/* Floating tag card — current service */}
            <div className="absolute bottom-5 left-6 z-[3] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_44px_rgba(8,42,92,0.16)]">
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
          </div>
        </motion.div>
      </div>

      {/* bottom svg */}
      <div className="absolute  bottom-0 md:h-14 h-8 w-full overflow-hidden leading-none">
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            fill="#FBFAF6"
          />
        </svg>
      </div>
    </main>
  );
};

export default Hero;

{
  /* <motion.figure className="relative  hidden md:flex justify-center items-center">
  <AnimatedLines />
  <div
    className="absolute top-0 left-0 w-[20rem] h-[20rem] rounded-full 
bg-blue-500 
opacity-40 "
  />

  <div className="absolute w-[20rem] h-[20rem] shadow-xl rounded-full bg-red-600/30  bottom-0 -right-10" />

  <div
    className="absolute w-0 h-0 
      border-l-[120px] border-l-transparent
      border-r-[120px] border-r-transparent
      border-b-[200px] border-b-yellow-400/30
      blur-2xl top-10 right-20"
  />

  <motion.div className="relative z-1">
    <Image
      src="/banner.png"
      alt="Hero Illustration"
      width={1000}
      height={1000}
      className="object-contain h-[30em] drop-shadow-2xl"
      priority
    />
  </motion.div>

  <FloatingTag text="SEO" className="left-24 top-24 !bg-red-500 !text-white" />
  <FloatingTag
    text="Web Development"
    className="right-0 top-46 !bg-green-500 !text-white"
  />
  <FloatingTag
    text="Graphic Design"
    className="left-32 bottom-24 !bg-blue-500 !text-white"
  />
</motion.figure>; */
}
