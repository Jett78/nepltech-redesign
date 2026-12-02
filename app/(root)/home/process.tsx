"use client";
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { Code2, PenTool, Rocket, Search } from "lucide-react";
import Image from "next/image";
import React, { useRef, useState } from "react";

const STEPS = [
  {
    title: "Discover",
    description:
      "We start by understanding your business, your audience and your goals — then map the shortest path from idea to product.",
    icon: Search,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Discovery meeting with the client team",
  },
  {
    title: "Design",
    description:
      "Wireframes and polished UI in your brand's colours, reviewed together with you before a single line of code is written.",
    icon: PenTool,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Designer working on brand visuals",
  },
  {
    title: "Develop",
    description:
      "Clean, fast and scalable code, built in weekly sprints with regular demos — so you always know exactly where things stand.",
    icon: Code2,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Developer writing code on a laptop",
  },
  {
    title: "Launch & Support",
    description:
      "We test, deploy and monitor your launch — then stay with you for updates, improvements and growth long after go-live.",
    icon: Rocket,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Team collaborating after launch",
  },
];

function StepPanel({
  step,
  index,
  progress,
  scale,
  y,
}: {
  step: (typeof STEPS)[number];
  index: number;
  progress: MotionValue<number>;
  scale: MotionValue<number>;
  y: MotionValue<number>;
}) {
  const count = STEPS.length;
  const opacity = useTransform(
    progress,
    [index / count, (index + 1) / count],
    [0, 1],
  );
  const Icon = step.icon;
  return (
    <motion.div
      style={{ opacity: index === 0 ? undefined : opacity, scale, y }}
      className="absolute inset-0"
    >
      <div className="relative h-full w-full overflow-hidden rounded-3xl">
        <Image
          src={step.image}
          alt={step.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E5C]/60 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 flex max-w-md items-start gap-4 rounded-2xl bg-white/95 p-5 backdrop-blur">
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-secondarymain/10 text-secondarymain">
            <Icon className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-primarymain">
              Step {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mt-0.5 block text-lg font-bold text-[#0B2E5C]">
              {step.title}
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-zinc-600">
              {step.description}
            </span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}

const Process = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 0.94]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(
      Math.min(STEPS.length - 1, Math.floor(v * STEPS.length)),
    );
  });

  return (
    <section aria-label="Our process">
      {/* Desktop: pinned screen, steps cross-fade with scroll */}
      <div
        ref={containerRef}
        className="relative hidden h-[300vh] lg:block"
      >
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden bg-white">
          <div className="mx-auto w-full max-w-7xl flex-none px-4 pt-24 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-secondarymain">
              <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
              Our Process
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
              From Idea to <span className="text-primarymain">Launch</span>
            </h2>
            <div className="mx-auto mt-4 flex w-fit items-center gap-1.5">
              <span className="h-1 w-10 rounded-full bg-primarymain" />
              <span className="h-1 w-4 rounded-full bg-secondarymain" />
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-lighttext sm:text-base">
              A simple, transparent way of working — you always know what
              happens next, and when.
            </p>
            <div className="mt-6 flex items-center justify-center gap-2 sm:gap-3">
              {STEPS.map((step, i) => (
                <span
                  key={step.title}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-300 sm:text-sm ${
                    i === active
                      ? "bg-[#0B2E5C] text-white"
                      : "bg-zinc-100 text-zinc-400"
                  }`}
                >
                  <span
                    className={
                      i === active ? "text-red-300" : "text-zinc-300"
                    }
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>{" "}
                  {step.title}
                </span>
              ))}
            </div>
          </div>
          <div className="relative mx-auto min-h-0 w-full max-w-5xl flex-1 px-4 pb-10 pt-6">
            {STEPS.map((step, i) => (
              <StepPanel
                key={step.title}
                step={step}
                index={i}
                progress={scrollYProgress}
                scale={scale}
                y={y}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Smaller screens: stacked step cards */}
      <div className="mx-4 max-w-7xl py-12 lg:hidden xl:mx-auto">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-secondarymain">
            <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
            Our Process
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
            From Idea to <span className="text-primarymain">Launch</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-lighttext">
            A simple, transparent way of working — you always know what
            happens next, and when.
          </p>
        </div>
        <div className="mt-8 space-y-6">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="overflow-hidden rounded-3xl border border-zinc-200"
              >
                <div className="relative h-48 sm:h-56">
                  <Image
                    src={step.image}
                    alt={step.imageAlt}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>
                <div className="flex items-start gap-4 p-5">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-secondarymain/10 text-secondarymain">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-primarymain">
                      Step {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 block text-lg font-bold text-[#0B2E5C]">
                      {step.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-zinc-600">
                      {step.description}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
