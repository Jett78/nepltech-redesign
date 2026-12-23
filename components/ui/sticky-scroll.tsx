"use client";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import React, { ReactNode, useRef, useState } from "react";

export type StickyScrollBlock = {
  eyebrow: string;
  title: ReactNode;
  body: ReactNode;
  image: string;
  imageAlt: string;
  chip: ReactNode;
};

const StickyScroll = ({ blocks }: { blocks: StickyScrollBlock[] }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      blocks.length - 1,
      Math.max(0, Math.floor(value * blocks.length))
    );
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <div ref={containerRef} className="relative lg:grid lg:grid-cols-2 lg:gap-16">
   

      {/* Sticky visual (desktop) */}
      <div className="relative hidden lg:block">
        <div className="sticky top-28 flex h-[calc(100vh-9rem)] items-center">
          <div className="relative w-full">
            <span className="absolute -left-4 -top-4 h-full w-full rounded-[1.75rem] border-2 border-secondarymain/20" />
            <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem]">
              {blocks.map((block, index) => (
                <motion.div
                  key={index}
                  initial={false}
                  animate={{
                    opacity: active === index ? 1 : 0,
                    scale: active === index ? 1 : 1.06,
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={block.image}
                    width={1200}
                    height={900}
                    alt={block.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 600px"
                    priority={index === 0}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              ))}
              <span className="absolute inset-0 bg-gradient-to-t from-[#0B2E5C]/35 via-transparent to-transparent" />
            </figure>

            <div className="absolute -bottom-6 left-6">
              {blocks.map((block, index) => (
                <motion.span
                  key={index}
                  initial={false}
                  animate={{
                    opacity: active === index ? 1 : 0,
                    y: active === index ? 0 : 8,
                  }}
                  transition={{ duration: 0.35 }}
                  className={active === index ? "block" : "pointer-events-none absolute bottom-0 left-0"}
                >
                  {block.chip}
                </motion.span>
              ))}
            </div>

            {/* Progress dots */}
            <div className="absolute -right-2 top-1/2 flex -translate-y-1/2 flex-col gap-2.5">
              {blocks.map((_, index) => (
                <span
                  key={index}
                  className={`w-2 rounded-full transition-all duration-500 ${
                    active === index
                      ? "h-9 bg-primarymain"
                      : "h-2 bg-secondarymain/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

         {/* Scrolling text blocks */}
      <div>
        {blocks.map((block, index) => (
          <div
            key={index}
            className="flex items-center py-10 lg:min-h-[85vh] lg:py-0"
          >
            <motion.div
              animate={{
                opacity: active === index ? 1 : 0.75,
                y: active === index ? 0 : 12,
              }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="w-full"
            >
              {/* Inline visual on smaller screens (the sticky panel is lg-only) */}
              <figure className="relative mb-7 overflow-hidden rounded-[1.75rem] lg:hidden">
                <Image
                  src={block.image}
                  width={1000}
                  height={700}
                  alt={block.imageAlt}
                  sizes="(max-width: 1024px) 100vw, 600px"
                  priority={index === 0}
                  className="h-60 w-full object-cover sm:h-72"
                />
                <span className="absolute bottom-4 left-4">{block.chip}</span>
              </figure>

              <span className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
                {block.eyebrow}
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-gray-800 sm:text-4xl">
                {block.title}
              </h2>
              <span className="mt-5 flex gap-1.5">
                <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
                <span className="h-1.5 w-5 rounded-full bg-primarymain" />
              </span>
              <div className="mt-5  ">{block.body}</div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StickyScroll;
