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

// Scroll choreography inside the pinned screen (progress 0 -> 1):
// 0.00-0.20  FAQ fully visible, exactly as the normal section
// 0.15-0.50  FAQ drifts up and fades away ("goes back") while the
//            testimonials layer rises into the centre and fades in
// 0.45-1.00  testimonial cards cross-fade one by one
const FADE_START = 0.45;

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

  // FAQ goes back: drifts up and fades out in the first half of the scroll
  const faqY = useTransform(scrollYProgress, [0.2, 0.5], [0, -170]);
  const faqOpacity = useTransform(scrollYProgress, [0.2, 0.5], [1, 0]);
  const faqPointerEvents = useTransform(scrollYProgress, (v) =>
    v > 0.45 ? "none" : "auto",
  ) as MotionValue<"auto" | "none">;

  // Testimonials rise into the freed screen and fade in
  const testiY = useTransform(scrollYProgress, [0.15, 0.5], [340, 0]);
  const testiOpacity = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);

  // Shared gentle settle for the cards while they cycle
  const cardScale = useTransform(
    scrollYProgress,
    [FADE_START, 1],
    [1.04, 1],
  );
  const cardY = useTransform(scrollYProgress, [FADE_START, 1], [0, -24]);

  const count = Math.max(1, testimonials.length);
  const slice = (1 - FADE_START) / count;

  return (
    <>
      {/* Desktop: one pinned screen — FAQ first, then it goes back and
          the testimonials take the screen, cross-fading with scroll */}
      <div ref={containerRef} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 h-screen overflow-hidden bg-white">
          {/* FAQ layer */}
          <motion.section
            style={{
              y: faqY,
              opacity: faqOpacity,
              pointerEvents: faqPointerEvents,
            }}
            className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-8 px-4 pt-24"
          >
            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
                Frequently Asked {""}
                <span className="text-primarymain">Questions</span>
              </h2>
              <p className="w-[90%] text-sm font-medium leading-[1.8] text-lighttext">
                Learn more about Nepal Tech Innovation, our digital marketing
                services in Nepal, and how we help businesses grow online
                through SEO, social media marketing, and data-driven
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
          </motion.section>

          {/* Testimonials layer */}
          <motion.section
            style={{ y: testiY, opacity: testiOpacity }}
            className="absolute inset-0 flex flex-col items-center justify-center px-4"
          >
            <h2 className="flex-none text-center text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
              What Our {""}
              <span className="text-primarymain">Clients</span> Have to Say
            </h2>
            <div className="relative h-[430px] w-full flex-none">
              {testimonials.length > 0 ? (
                testimonials.map((item, index) => (
                  <StickyTestimonial
                    key={index}
                    item={item}
                    progress={scrollYProgress}
                    range={[
                      FADE_START + index * slice,
                      FADE_START + (index + 1) * slice,
                    ]}
                    scale={cardScale}
                    y={cardY}
                    isFirst={index === 0}
                  />
                ))
              ) : (
                <NoData />
              )}
            </div>
          </motion.section>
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
