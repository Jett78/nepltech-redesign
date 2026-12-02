"use client";

import { motion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import React, { useRef } from "react";

type Step = {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
};

const steps: Step[] = [
  {
    title: "Planning & Discovery",
    body: "Every project starts with listening. We learn your business, your customers and your goals, research your market and your competitors, and turn it all into a clear plan — scope, sitemap, timeline and cost — agreed with you upfront, so there are no surprises later.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Planning a project with the Nepal Tech team",
  },
  {
    title: "Designing",
    body: "Next we sketch wireframes and design the full interface in your brand's colours — every screen, every button, every detail. You review the design and we refine it together until you approve it, because nothing gets built until you love how it looks.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Designing an interface in brand colours",
  },
  {
    title: "Development",
    body: "Then our developers build it with clean, fast and scalable code. You are never left in the dark: we share regular progress demos as the work moves forward, and everything is tested across phones, tablets and desktops before it goes anywhere near launch.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Developing the product with clean code",
  },
  {
    title: "Launch & Support",
    body: "Finally we deploy, double-check everything live and hand the product over to you — with training if you need it. And launch day is not goodbye: we stay available for updates, improvements and support as your business grows.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "The team launching and supporting the product",
  },
];

const HowWeWork = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    mass: 0.4,
  });

  return (
    <section className="mx-auto w-full max-w-7xl px-5 sm:px-8">
      <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
        <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
        How We Work
      </span>
      <h2 className="mt-5 text-3xl font-extrabold text-[#0B2E5C] sm:text-4xl">
        From Idea to <span className="text-primarymain">Launch</span>
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-lighttext">
        A simple, transparent process — you always know what is happening,
        what comes next, and when your product goes live.
      </p>

      <div ref={timelineRef} className="relative mt-14">
        {/* Track */}
        <div className="absolute bottom-0 left-5 top-0 w-[3px] -translate-x-1/2 rounded-full bg-secondarymain/10 md:left-[calc(15rem+1.25rem)]" />
        {/* Scroll beam: fills with brand blue to red as you scroll */}
        <motion.div
          style={{ scaleY: beamScaleY }}
          className="absolute bottom-0 left-5 top-0 w-[3px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-secondarymain via-[#7a4fd0] to-primarymain md:left-[calc(15rem+1.25rem)]"
        />

        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0.15 }}
            whileInView={{ opacity: 1 }}
            viewport={{ margin: "-12% 0px -12% 0px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative grid grid-cols-[2.5rem_1fr] md:grid-cols-[15rem_2.5rem_1fr]"
          >
            {/* Sticky step title (desktop) */}
            <div className="hidden pr-6 md:block">
              <div className="sticky top-28 pb-20">
                <p className="text-sm font-extrabold tracking-[0.2em] text-primarymain">
                  STEP {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-3xl font-extrabold leading-tight text-[#0B2E5C]">
                  {step.title}
                </h3>
              </div>
            </div>

            {/* Dot on the line */}
            <div className="relative">
              <span className="absolute left-1/2 top-2 z-10 h-5 w-5 -translate-x-1/2 rounded-full bg-zinc-100 ring-2 ring-zinc-300" />
            </div>

            {/* Content */}
            <div className="pb-20 pl-4 md:pl-8">
              <p className="text-sm font-extrabold tracking-[0.2em] text-primarymain md:hidden">
                STEP {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-2xl font-extrabold text-[#0B2E5C] md:hidden">
                {step.title}
              </h3>
              <p className="mt-1 max-w-3xl text-base leading-[1.8] text-lighttext md:mt-0">
                {step.body}
              </p>
              <div className="relative mt-6 aspect-[16/9] w-full max-w-3xl overflow-hidden rounded-2xl">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 768px"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowWeWork;
