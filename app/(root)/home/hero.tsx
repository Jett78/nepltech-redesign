"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { Button } from "@/components/ui/moving-border";
import PrimaryButton from "@/components/button/primary-button";
import { containerVariants, itemVariantsX } from "@/lib/motion";
import Threads from "@/components/ui/threads";

const Hero = () => {
  return (
    <main className="relative">
      <div
        className="opacity-60 md:block hidden"
        style={{ width: "100%", height: "550px", position: "absolute" }}
      >
        <Threads
          amplitude={1.8}
          distance={0.8}
          enableMouseInteraction={false}
        />
      </div>
      <figure className="absolute inset-0 h-full w-full  opacity-10 z-[0] pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          alt="backgorund-image"
          width={1000}
          height={1000}
          className="object-cover h-full w-full"
          priority
        />
      </figure>

      <div className=" md:h-[40em] h-[30em]   max-w-7xl xl:mx-auto mx-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-8 absolute md:top-1/2 top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div>
            <motion.div
              variants={itemVariantsX}
              className="flex justify-center w-full"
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
              className="mt-2 text-black font-bold lg:text-6xl  text-center  sm:text-4xl text-2xl   leading-[1.1]"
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
            className="text-black/80  text-center md:text-base text-sm"
          >
            Every line of code, every curve of design — made with purpose.
          </motion.p>
          <motion.div
            variants={itemVariantsX}
            className="flex  justify-center gap-2"
          >
            <PrimaryButton title="Get a Quote" href="/contact" />
          </motion.div>
        </motion.div>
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
