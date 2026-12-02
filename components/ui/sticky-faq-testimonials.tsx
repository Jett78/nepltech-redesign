"use client";
import Faq, { agencyFAQs } from "@/app/(root)/home/faq";
import NoData from "@/app/dashboard/no-data";
import TestimonialCard from "@/components/cards/testimonials-card";
import TestimonialSlider from "@/components/sliders/testimonial-slider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Testimonial } from "@/types/testimonial";
import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import React, { useRef } from "react";

function StickyTestimonial({
  item,
  progress,
  range,
  scale,
  y,
  isFirst,
}: {
  item: Testimonial;
  progress: MotionValue<number>;
  range: [number, number];
  scale: MotionValue<number>;
  y: MotionValue<number>;
  isFirst: boolean;
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <motion.div
      style={{ opacity: isFirst ? undefined : opacity, scale, y }}
      className="absolute inset-0 flex items-center justify-center px-4"
    >
      <div className="w-full max-w-2xl [@media(max-height:860px)]:scale-[0.85]">
        <TestimonialCard item={item} />
      </div>
    </motion.div>
  );
}

const StickyFaqTestimonials = ({
  testimonials,
}: {
  testimonials: Testimonial[];
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const count = Math.max(1, testimonials.length);

  return (
    <>
      {/* Desktop: sticky screen — FAQ on top, testimonials cross-fading below */}
      <div ref={containerRef} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden bg-white">
          <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-4 pb-8 pt-24">
            {/* FAQ — same heading, text and accordion as the FAQ section */}
            <section className="grid flex-none grid-cols-2 gap-8">
              <div className="space-y-3">
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
                  Frequently Asked {""}
                  <span className="text-primarymain">Questions</span>
                </h2>
                <p className="w-[90%] text-sm font-medium leading-[1.8] text-lighttext">
                  Learn more about Nepal Tech Innovation, our digital
                  marketing services in Nepal, and how we help businesses grow
                  online through SEO, social media marketing, and data-driven
                  strategies.
                </p>
              </div>
              <div>
                <Accordion
                  type="single"
                  collapsible
                  className="w-full"
                  defaultValue={agencyFAQs[0].id}
                >
                  {agencyFAQs.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="cursor-pointer py-3 text-sm font-semibold text-black/90">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="flex w-full flex-col gap-4">
                        {item.content.map((text, index) => (
                          <p
                            key={index}
                            className="text-xs font-medium leading-6 text-lighttext sm:text-sm"
                          >
                            {text}
                          </p>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* Testimonials — cross-fade with scroll, like the sticky hero images */}
            <section className="relative mt-2 flex min-h-0 flex-1 flex-col">
              <h2 className="flex-none pt-1 text-center text-2xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-3xl">
                What Our {""}
                <span className="text-primarymain">Clients</span> Have to Say
              </h2>
              <div className="relative min-h-0 flex-1">
                {testimonials.length > 0 ? (
                  testimonials.map((item, index) => (
                    <StickyTestimonial
                      key={index}
                      item={item}
                      progress={scrollYProgress}
                      range={[index / count, (index + 1) / count]}
                      scale={scale}
                      y={y}
                      isFirst={index === 0}
                    />
                  ))
                ) : (
                  <NoData />
                )}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Smaller screens: the two sections as they are, stacked */}
      <div className="lg:hidden">
        <Faq />
        <div className="mx-4 max-w-7xl xl:mx-auto">
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
              What Our {""}
              <span className="text-primarymain">Clients</span> Have to Say
            </h2>
            <p className="mt-2 text-center text-xs font-medium text-lighttext">
              Hear from some of our satisfied clients who have been experienced
            </p>
          </div>
          <TestimonialSlider testimonial={testimonials} />
        </div>
      </div>
    </>
  );
};

export default StickyFaqTestimonials;
