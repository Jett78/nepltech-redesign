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

const Hero = () => {
  return (
    <main className="relative overflow-hidden ">
      <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#636363_1px,#efefef11_1px)] bg-[size:8px_8px]" />

      <div>
        <figure>
          <Image
            src="https://images.unsplash.com/photo-1730130054404-c2bd8e7038c2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            height={1000}
            width={1000}
            alt="image"
            className="w-full h-[45em] grayscale"
          />

          <div className="bg-gradient-to-r from-black via-black/50 to-transparent inset-0 absolute" />
        </figure>

        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-7xl">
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
                  className="bg-white   text-black/70  border-neutral-200 "
                >
                  Building Digital Possibilities
                </Button>
              </motion.div>
              <motion.h2
                variants={itemVariantsX}
                className="mt-2 text-white font-bold lg:text-5xl  md:text-start text-center  sm:text-4xl text-2xl   leading-[1.1]"
              >
                <span className="text-red-600   ">Code</span> is our craft,
                <span className="text-white   ">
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
              className="text-white/80  md:text-start text-center md:text-base text-sm"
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
