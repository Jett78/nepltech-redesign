"use client";
import { motion } from "motion/react";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { Button } from "@/components/ui/moving-border";
import PrimaryButton from "@/components/button/primary-button";
import { containerVariants, itemVariantsX } from "@/lib/motion";
import Image from "next/image";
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

const Hero = () => {
  return (
    <main className="relative  md:h-[45em] h-[32em] flex justify-center items-center ">
      <figure>
        <Image
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Slide 1"
          width={1000}
          height={1000}
          className="h-full w-full object-cover absolute top-0 opacity-10"
        />
        <div className="z-0 pointer-events-none bg-blue-500/20 absolute h-full w-full inset-0" />
      </figure>
      <div className=" grid md:grid-cols-2 items-center w-full gap-8 max-w-7xl xl:mx-auto mx-4 ">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-8 relative z-2 "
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
              className="mt-2 text-black font-bold lg:text-5xl  md:text-start text-center  sm:text-4xl text-2xl   leading-[1.1]"
            >
              <span className="text-red-600   ">Code</span> is our craft,
              <span className="text-black">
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
        <motion.div
          variants={itemVariantsX}
          initial="hidden"
          animate="show"
          className="hidden md:block relative z-2 w-full"
        >
          <div className="max-w-[35rem] mx-auto">
            <Slider {...sliderSettings}>
              {heroSlides.map((slide) => (
                <div key={slide.src} className="px-2">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    width={1600}
                    height={1200}
                    className="h-[21em] lg:h-[24em] w-full object-cover rounded-2xl shadow-xl"
                    priority={slide.src === "/webd.jpeg"}
                  />
                </div>
              ))}
            </Slider>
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
