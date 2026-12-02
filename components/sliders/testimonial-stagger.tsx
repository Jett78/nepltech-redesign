"use client";
import { Testimonial } from "@/types/testimonial";
import { Icon } from "@iconify/react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";

// Fanned-card testimonial carousel: the active card stands upright in the
// centre on a brand-blue panel; neighbours tilt away on either side in
// white. Arrows, side-card clicks and a gentle autoplay move the fan.
const TestimonialStagger = ({
  testimonial,
}: {
  testimonial: Testimonial[];
}) => {
  const items = testimonial ?? [];
  const count = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => {
      setActive((a) => (a + dir + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused || count < 2) return;
    timer.current = setInterval(() => go(1), 6000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, count, go]);

  if (count === 0) return null;

  const offsetFor = (index: number) => {
    let raw = (index - active) % count;
    if (raw > count / 2) raw -= count;
    if (raw < -count / 2) raw += count;
    return raw;
  };

  return (
    <div
      className="overflow-hidden py-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto h-[430px] max-w-5xl sm:h-[450px]">
        {items.map((item, index) => {
          const offset = offsetFor(index);
          const abs = Math.abs(offset);
          const isActive = offset === 0;
          if (abs > 2) return null;
          return (
            <motion.article
              key={index}
              onClick={() => !isActive && setActive(index)}
              animate={{
                x: `${offset * 58}%`,
                rotate: offset * 6,
                scale: isActive ? 1 : abs === 1 ? 0.88 : 0.76,
                opacity: abs === 2 ? 0.45 : 1,
                y: abs * 14,
              }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
              style={{ zIndex: 10 - abs }}
              className={`absolute left-1/2 top-8 w-[300px] -translate-x-1/2 rounded-3xl p-6 pt-12 text-center sm:w-[360px] ${
                isActive
                  ? "bg-gradient-to-br from-secondarymain to-[#0B2E5C] text-white shadow-2xl shadow-secondarymain/30"
                  : "cursor-pointer border border-zinc-200 bg-white text-zinc-700 shadow-lg shadow-zinc-200/60"
              }`}
            >
              <div className="absolute -top-9 left-1/2 -translate-x-1/2">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={100}
                  height={100}
                  loading="lazy"
                  className={`h-[72px] w-[72px] rounded-full object-cover ring-4 ${
                    isActive ? "ring-white" : "ring-zinc-100"
                  }`}
                />
              </div>
              <Icon
                icon="icon-park-outline:quote"
                width="34"
                height="34"
                className={`mx-auto ${
                  isActive ? "text-white/80" : "text-secondarymain"
                }`}
              />
              <p
                className={`mt-3 line-clamp-6 text-sm leading-[1.75] ${
                  isActive ? "text-white/95" : "text-zinc-600"
                }`}
              >
                {item.message}
              </p>
              <h3
                className={`mt-5 text-base font-bold ${
                  isActive ? "text-white" : "text-[#0B2E5C]"
                }`}
              >
                {item.name}
              </h3>
              <p
                className={`text-xs font-medium ${
                  isActive ? "text-red-300" : "text-primarymain"
                }`}
              >
                {item.designation}
              </p>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => go(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#0B2E5C] shadow-sm transition hover:border-secondarymain hover:bg-secondarymain hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => go(1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#0B2E5C] shadow-sm transition hover:border-secondarymain hover:bg-secondarymain hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default TestimonialStagger;
