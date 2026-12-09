"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
const Faq = () => {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: agencyFAQs.map((item) => ({
      "@type": "Question",
      name: item.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.content.join(" "),
      },
    })),
  };

  return (
    <main className="bg-white py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="  max-w-7xl xl:mx-auto mx-4 grid md:grid-cols-2  gap-8 ">
        <motion.div
          className=" space-y-3 h-fit md:sticky top-20"
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h2 className="text-center md:text-start text-3xl font-extrabold tracking-tight text-gray-800 sm:text-4xl">
            Frequently Asked {""}
            <span className="text-primarymain  ">Questions</span>
          </h2>

          <p className="leading-[1.8] md:text-sm text-xs md:w-[90%] md:text-start text-center font-medium text-lighttext ">
            {" "}
            Learn more about Nepal Tech Innovation, our digital marketing
            services in Nepal, and how we help businesses grow online through
            SEO, social media marketing, and data-driven strategies.
          </p>
        </motion.div>
        <div>
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue={agencyFAQs[0].id}
          >
            {agencyFAQs.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="faq-question font-semibold cursor-pointer text-black/90 sm:text-base text-sm">
                  {item.title}
                </AccordionTrigger>

                <AccordionContent className="flex flex-col gap-4 w-full ">
                  {item.content.map((text, index) => (
                    <p
                      key={index}
                      className="leading-6 font-medium text-lighttext text-xs sm:text-sm"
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
    </main>
  );
};

export default Faq;

const agencyFAQs = [
  {
    id: "services",
    title: "Our Digital Marketing Services",
    content: [
      "Nepal Tech Innovation is a full-service digital marketing agency in Nepal offering SEO, social media marketing, Google Ads, content marketing, and website optimization.",
      "We help startups, SMEs, and enterprises grow online visibility, generate quality leads, and increase conversions using data-driven strategies.",
    ],
  },
  {
    id: "process",
    title: "How We Work",
    content: [
      "Our process starts with in-depth market research, competitor analysis, and SEO audits tailored to the Nepali and global market.",
      "We then create customized digital strategies, execute campaigns, track performance, and continuously optimize for better ROI.",
    ],
  },
  {
    id: "why-us",
    title: "Why Choose Nepal Tech Innovation",
    content: [
      "We combine local market expertise with global digital marketing best practices to deliver measurable results.",
      "Our team focuses on transparency, performance reporting, and long-term growth rather than short-term traffic spikes.",
    ],
  },
  {
    id: "seo",
    title: "Do You Provide SEO Services in Nepal?",
    content: [
      "Yes, we offer professional SEO services in Nepal focused on increasing organic traffic, improving Google rankings, and boosting local visibility.",
      "Our SEO strategies include keyword research, on-page optimization, technical SEO, content creation, and local SEO for Nepali businesses.",
    ],
  },
  {
    id: "social-media",
    title: "Social Media Marketing for Nepali Businesses",
    content: [
      "We manage and grow brands across platforms like Facebook, Instagram, TikTok, LinkedIn, and YouTube.",
      "Our social media marketing services help Nepali businesses increase engagement, brand awareness, and conversions through targeted campaigns.",
    ],
  },

  {
    id: "pricing",
    title: "Pricing & Digital Marketing Packages",
    content: [
      "Our digital marketing pricing is flexible and customized based on your business goals, industry, and campaign requirements.",
      "We offer transparent packages with no hidden costs and clear performance reporting.",
    ],
  },
  {
    id: "results",
    title: "How Long Does It Take to See Results?",
    content: [
      "SEO typically shows measurable results within 3 to 6 months, depending on competition and current website performance.",
      "Paid advertising and social media campaigns can deliver leads and traffic much faster, often within days of launch.",
    ],
  },
  {
    id: "consultation",
    title: "Free Consultation & Support",
    content: [
      "We offer a free digital marketing consultation to understand your business goals and recommend the best growth strategy.",
      "Our team provides ongoing support, regular performance reports, and dedicated account management for every client.",
    ],
  },
];
