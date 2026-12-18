"use client";
import Image from "next/image";
import React from "react";
import CountStats from "./count-stats";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Eye,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { AboutPageContent } from "@/types/about-page";

const valueIcons = [ShieldCheck, TrendingUp, Lightbulb, HeartHandshake];
const valueTints = [
  "bg-secondarymain/10 text-secondarymain",
  "bg-primarymain/10 text-primarymain",
];

/** Renders [bracketed] words in the accent colour. */
const Highlight = ({
  text,
  className,
}: {
  text: string;
  className: string;
}) => (
  <>
    {text.split(/(\[[^\]]+\])/g).map((part, i) =>
      part.startsWith("[") && part.endsWith("]") ? (
        <span key={i} className={className}>
          {part.slice(1, -1)}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    )}
  </>
);

const Paragraphs = ({
  text,
  className,
}: {
  text: string;
  className: string;
}) => (
  <>
    {text
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean)
      .map((paragraph, i) => (
        <p key={i} className={className}>
          {paragraph}
        </p>
      ))}
  </>
);

const fadeUp = {
  initial: { y: 40, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  transition: { duration: 0.5, ease: "easeOut" as const },
  viewport: { once: true, amount: 0.3 },
};

const CompanyStory = ({ content }: { content: AboutPageContent }) => {
  return (
    <main className="space-y-16 pb-16 md:space-y-24 md:pb-24">
      {/* Page hero */}
      <section className="bg-gradient-to-br from-[#0B2E5C] via-secondarymain to-[#0B2E5C] py-16 md:py-24">
        <div className="mx-4 max-w-7xl xl:mx-auto">
          <motion.div {...fadeUp} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
              {content.heroBadge}
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl">
              <Highlight text={content.heroTitle} className="text-red-300" />
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75">
              {content.heroDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who we are */}
      <section className="mx-4 grid max-w-7xl items-center gap-12 md:grid-cols-2 xl:mx-auto">
        <motion.div {...fadeUp} className="space-y-5">
          <span className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
            {content.whoBadge}
          </span>
          <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-gray-800 sm:text-4xl">
            <Highlight text={content.whoTitle} className="text-primarymain" />
          </h2>
          <span className="flex gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
            <span className="h-1.5 w-5 rounded-full bg-primarymain" />
          </span>
          <Paragraphs
            text={content.whoDescription}
            className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base"
          />
        </motion.div>

        <motion.div {...fadeUp} className="relative">
          <span className="absolute -right-4 -top-4 h-full w-full rounded-[1.75rem] border-2 border-secondarymain/20" />
          <figure className="relative h-full w-full">
            <Image
              src={content.whoImage}
              width={1000}
              height={1000}
              alt="Nepal Tech Innovations team at work"
              priority
              className="h-full w-full rounded-[1.75rem] object-cover"
            />
          </figure>
          <div className="absolute -bottom-6 right-6 flex items-center gap-3 rounded-2xl border border-secondarymain/10 bg-white px-4 py-3 shadow-[0_18px_44px_rgba(8,42,92,0.16)]">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primarymain/10 text-primarymain">
              <Award className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-bold leading-tight text-gray-800">
                {content.badgeTitle}
              </span>
              <span className="block text-xs text-zinc-500">
                {content.badgeSubtitle}
              </span>
            </span>
          </div>
        </motion.div>
      </section>

      <CountStats stats={content.stats} />

      {/* Mission & Vision */}
      <section className="mx-4 max-w-7xl xl:mx-auto">
        <motion.div {...fadeUp} className="text-center">
          <span className="inline-block rounded-full bg-primarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primarymain">
            {content.missionBadge}
          </span>
          <h2 className="mt-5 text-3xl font-extrabold text-gray-800 sm:text-4xl">
            <Highlight
              text={content.missionHeading}
              className="text-primarymain"
            />
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <motion.div
            {...fadeUp}
            className="rounded-3xl border border-zinc-200 bg-white p-7 sm:p-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondarymain text-white">
              <Target className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-extrabold text-gray-800">
              {content.missionTitle}
            </h3>
            <div className="mt-3 space-y-3">
              <Paragraphs
                text={content.missionDescription}
                className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base"
              />
            </div>
            <ul className="mt-5 space-y-3">
              {content.missionPoints.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-gray-800"
                >
                  <CheckCircle2 className="h-5 w-5 flex-none text-primarymain" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-3xl border border-zinc-200 bg-white p-7 sm:p-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primarymain text-white">
              <Eye className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-extrabold text-gray-800">
              {content.visionTitle}
            </h3>
            <div className="mt-3 space-y-3">
              <Paragraphs
                text={content.visionDescription}
                className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core values */}
      <section className="mx-4 max-w-7xl xl:mx-auto">
        <motion.div {...fadeUp}>
          <span className="inline-block rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
            {content.valuesBadge}
          </span>
          <h2 className="mt-5 text-3xl font-extrabold text-gray-800 sm:text-4xl">
            <Highlight
              text={content.valuesHeading}
              className="text-primarymain"
            />
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.coreValues.map((value, i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <motion.div
                key={value.title}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.45,
                  ease: "easeOut",
                  delay: i * 0.08,
                }}
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-3xl border border-zinc-200 bg-white p-6 transition-colors duration-300 hover:border-secondarymain/40 sm:p-7"
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${
                    valueTints[i % valueTints.length]
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-gray-800">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-lighttext">
                  {value.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default CompanyStory;
