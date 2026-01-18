"use client";
import { motion } from "motion/react";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { Button } from "@/components/ui/moving-border";
import PrimaryButton from "@/components/button/primary-button";
import { containerVariants, itemVariantsX } from "@/lib/motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Image from "next/image";
import Threads from "@/components/ui/threads";

const settings = {
  infinite: true,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
  fade: true,
  autoplay: true,
  autoplaySpeed: 2500,
  arrows: false,
  cssEase: "linear",
  pauseOnHover: false,
  pauseOnFocus: false,
};
const AnimatedCircle = ({
  color = "blue-800",
  size = "64",
  position = "top-0 left-0",
}) => (
  <motion.div
    className={`absolute  ${position} md:w-${size} md:h-${size} w-10 h-10  rounded-full border-2 border-${color} `}
    animate={{
      x: [0, 40, -20, 0],
      y: [0, -40, 20, 0],
      rotate: 360,
    }}
    transition={{
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const FloatingOrb = ({
  color = "blue-800",
  position = "top-0 left-0",
  size = "20",
}) => (
  <motion.div
    className={`absolute ${position} md:w-${size} md:h-${size} w-10 h-10 rounded-full bg-${color}  `}
    animate={{
      scale: [1, 1.3, 1],
      opacity: [0.3, 0.6, 0.3],
    }}
    transition={{
      duration: 8,

      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const Hero = () => {
  return (
    <main className="relative overflow-hidden bg-gradient-to-l from-primarymain/20   to-secondarymain/10">
      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#d3d3d3_1px,#efefef11_1px)] bg-[size:8px_8px]" />
      <div
        className="opacity-40 md:block hidden"
        style={{ width: "100%", height: "550px", position: "absolute" }}
      >
        <Threads
          amplitude={1.8}
          distance={0.8}
          enableMouseInteraction={false}
        />
      </div>
      <AnimatedCircle size="10" color="red-400" position="bottom-10 left-0" />
      <AnimatedCircle size="20" color="blue-400" position="bottom-10 right-0" />
      <AnimatedCircle
        size="12"
        color="red-400"
        position="top-10 md:left-30 left-0"
      />
      <AnimatedCircle
        size="12"
        color="blue-400"
        position="top-10 md:right-30 -right-10"
      />

      <FloatingOrb color="blue-400" position="top-20 md:left-20 -left-10" />
      <FloatingOrb color="blue-400" position="top-0 left-0" />
      <FloatingOrb color="red-400" position="top-32 md:right-32 right-0" />
      <FloatingOrb color="red-400" position="top-10 md:right-20 -right-10" />
      <FloatingOrb color="red-400" position="bottom-20 md:left-20 -left-8" />
      <FloatingOrb
        color="blue-400"
        position="bottom-20 md:right-50 right-0"
        size="10"
      />
      <FloatingOrb color="red-400" position="bottom-10 md:right-20 -right-4" />

      <div className="z-2 relative md:h-[45em] h-[33em] grid gap-6 md:grid-cols-2 items-center max-w-7xl xl:mx-auto mx-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-8 "
        >
          <div>
            <motion.div
              variants={itemVariantsX}
              className="flex md:justify-start justify-center w-full"
            >
              <Button
                borderRadius="1.75rem"
                className="bg-white   dark:bg-slate-900 text-black/70 dark:text-white border-neutral-200 dark:border-slate-800"
              >
                Building Digital Possibilities
              </Button>
            </motion.div>
            <motion.h2
              variants={itemVariantsX}
              className="mt-2 text-black font-bold lg:text-5xl  md:text-start text-center  sm:text-4xl text-2xl   leading-[1.1]"
            >
              <span className="text-red-600   ">Code</span> is our craft,
              <span className="text-black   ">
                <br /> Design
              </span>{" "}
              is our <br />{" "}
              <motion.div
                variants={itemVariantsX}
                className=" mt-4 lg:text-5xl  sm:text-4xl text-2xl  "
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
              </motion.div>
            </motion.h2>
          </div>
          <motion.p
            variants={itemVariantsX}
            className="text-black/80  md:text-start text-center md:text-base text-sm"
          >
            Every line of code, every curve of design — made with purpose.
          </motion.p>
          <motion.div
            variants={itemVariantsX}
            className="flex  md:justify-start justify-center gap-2"
          >
            <PrimaryButton title="Contact Now" href="/contact" />
          </motion.div>
        </motion.div>

        <div className="md:block hidden">
          <Slider
            {...settings}
            className="relative bg-white/50 shadow-xl rounded-xl p-2 "
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="h-110 rounded-2xl overflow-hidden focus:outline-none"
              >
                {/* Image Container */}
                <div className="relative w-full h-full">
                  <Image
                    src={slide.img}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                  {/* Text Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute bottom-0 left-0 right-0 p-6 sm:p-8"
                  >
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                      {slide.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-100 max-w-md">
                      {slide.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* bottom svg */}
      <div className="absolute bottom-0 md:h-14 h-8 w-full overflow-hidden leading-none">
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

const slides = [
  {
    img: "https://images.unsplash.com/photo-1730130054404-c2bd8e7038c2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Web Development",
    description: "Building responsive, fast, and scalable web applications",
  },
  {
    img: "https://images.unsplash.com/photo-1717079556888-c23cb91b450f?q=80&w=1044&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Graphic Design",
    description: "Creative visual solutions that elevate your brand",
  },
  {
    img: "https://images.unsplash.com/photo-1599658880436-c61792e70672?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    title: "SEO Optimization",
    description: "Maximize your online visibility with expert SEO strategies",
  },
];
