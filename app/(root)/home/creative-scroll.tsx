"use client";
import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { ArrowRight, MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";

// A pinned horizontal-scroll showcase in the "creative panels" style:
// vertical scrolling slides a row of full-height colour panels sideways.
// Each panel carries one oversized word with a workspace photo overlapping
// it. Content is Nepal Tech's own four crafts.
const PANELS = [
  {
    word: "WEBSITES",
    tint: "bg-[#DCE9FA]",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Developer building a website",
  },
  {
    word: "MOBILE",
    tint: "bg-[#FDE3E5]",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Mobile app on a phone",
  },
  {
    word: "MARKETING",
    tint: "bg-[#FCEFC7]",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Marketing analytics on a laptop",
  },
  {
    word: "DESIGN",
    tint: "bg-[#DFF3E0]",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Designer arranging brand visuals",
  },
];

// Track width: intro 100vw + 4 panels x 72vw + closing 100vw = 488vw,
// so the row travels 388vw while the section is pinned.
const TRAVEL_VW = 388;

function WordPanel({
  panel,
  drift,
}: {
  panel: (typeof PANELS)[number];
  drift: MotionValue<number>;
}) {
  return (
    <div
      className={`relative h-full w-[72vw] flex-none overflow-hidden ${panel.tint}`}
    >
      <span className="absolute inset-x-0 top-1/2 -translate-y-[110%] whitespace-nowrap text-center text-[10.5vw] font-black uppercase leading-none tracking-tight text-zinc-900">
        {panel.word}
      </span>
      <motion.div
        style={{ x: drift }}
        className="absolute bottom-0 left-1/2 h-[74%] w-[46%] -translate-x-1/2"
      >
        <Image
          src={panel.image}
          alt={panel.imageAlt}
          fill
          className="object-cover"
          sizes="40vw"
        />
      </motion.div>
    </div>
  );
}

const CreativeScroll = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${TRAVEL_VW}vw`]);
  const drift = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section aria-label="What we do">
      {/* Desktop: pinned horizontal scroll */}
      <div ref={containerRef} className="relative hidden h-[420vh] lg:block">
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div style={{ x }} className="flex h-full w-max">
            {/* Intro panel */}
            <div className="relative flex h-full w-screen flex-none flex-col justify-center bg-[#0B2E5C] px-10 xl:px-24">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-300">
                What we do
              </p>
              <h2 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[1.05] text-white xl:text-6xl">
                Four crafts.
                <br />
                One team.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
                Everything your brand needs to go digital — designed, built
                and marketed under one roof in Kathmandu.
              </p>
              <p className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-white/80">
                Keep scrolling
                <MoveRight className="h-4 w-4 animate-pulse" />
              </p>
            </div>

            {PANELS.map((panel) => (
              <WordPanel key={panel.word} panel={panel} drift={drift} />
            ))}

            {/* Closing panel */}
            <div className="flex h-full w-screen flex-none flex-col items-center justify-center bg-primarymain px-6 text-center">
              <h2 className="text-5xl font-extrabold text-white xl:text-6xl">
                Let&apos;s build yours.
              </h2>
              <p className="mt-4 max-w-md text-base text-white/85">
                Websites, apps, marketing and design — tell us where you want
                to go, we&apos;ll build the way there.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primarymain transition hover:bg-zinc-100"
              >
                Start a project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smaller screens: swipeable snap row with the same panels */}
      <div className="lg:hidden">
        <div className="flex snap-x snap-mandatory overflow-x-auto">
          <div className="flex h-[70vh] w-[88vw] flex-none snap-start flex-col justify-center bg-[#0B2E5C] px-6">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-red-300">
              What we do
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] text-white">
              Four crafts.
              <br />
              One team.
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Everything your brand needs to go digital — under one roof in
              Kathmandu.
            </p>
            <p className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-white/80">
              Swipe
              <MoveRight className="h-4 w-4" />
            </p>
          </div>
          {PANELS.map((panel) => (
            <div
              key={panel.word}
              className={`relative h-[70vh] w-[85vw] flex-none snap-start overflow-hidden ${panel.tint}`}
            >
              <span className="absolute inset-x-0 top-[16%] whitespace-nowrap text-center text-[13vw] font-black uppercase leading-none tracking-tight text-zinc-900">
                {panel.word}
              </span>
              <div className="absolute bottom-0 left-1/2 h-[68%] w-[62%] -translate-x-1/2">
                <Image
                  src={panel.image}
                  alt={panel.imageAlt}
                  fill
                  className="object-cover"
                  sizes="70vw"
                />
              </div>
            </div>
          ))}
          <div className="flex h-[70vh] w-[88vw] flex-none snap-start flex-col items-center justify-center bg-primarymain px-6 text-center">
            <h2 className="text-4xl font-extrabold text-white">
              Let&apos;s build yours.
            </h2>
            <p className="mt-3 max-w-xs text-sm text-white/85">
              Tell us where you want to go, we&apos;ll build the way there.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primarymain"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreativeScroll;
