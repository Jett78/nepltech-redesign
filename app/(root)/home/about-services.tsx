"use client";
import PrimaryButton from "@/components/button/primary-button";
import StickyScroll, { StickyScrollBlock } from "@/components/ui/sticky-scroll";
import {
  Award,
  CheckCircle2,
  ClipboardList,
  Code2,
  PenTool,
  Rocket,
} from "lucide-react";
import React from "react";

const highlights = [
  "Web & Mobile App Development",
  "Cloud Solutions",
  "AI Integration",
  "Digital Transformation Consulting",
];

const chipShell =
  "flex items-center gap-3 rounded-2xl border border-secondarymain/10 bg-white px-4 py-3 shadow-[0_18px_44px_rgba(8,42,92,0.16)]";

const blocks: StickyScrollBlock[] = [
  {
    eyebrow: "About Us",
    title: (
      <>
        Building Digital <span className="text-primarymain">Solutions</span>{" "}
        That Matter
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    imageAlt: "Nepal Tech Innovations team at work",
    chip: (
      <span className={chipShell}>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primarymain/10 text-primarymain">
          <Award className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-sm font-bold leading-tight text-[#0B2E5C]">
            4+ Years
          </span>
          <span className="block text-xs text-zinc-500">
            of Operation in Nepal
          </span>
        </span>
      </span>
    ),
    body: (
      <div>
        <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
          At Nepal Tech , we are a team of innovators, strategists, and
          problem-solvers dedicated to transforming ideas into powerful digital
          solutions. Founded with a passion for technology and creativity, we
          specialize in delivering high-quality IT services that empower
          businesses to grow in the digital era. From web and mobile app
          development to cloud solutions, AI integration, and digital
          transformation consulting, we craft tailored solutions that combine
          innovation with functionality.
        </p>
        <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-sm font-semibold text-[#0B2E5C]"
            >
              <CheckCircle2 className="h-5 w-5 flex-none text-primarymain" />
              {item}
            </li>
          ))}
        </ul>
        <div className="pt-7">
          <PrimaryButton title="Know More" href="/about" />
        </div>
        <p className="mt-10 hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-zinc-400 lg:flex">
          Keep scrolling — how we work
          <span className="inline-block animate-bounce">↓</span>
        </p>
      </div>
    ),
  },
  {
    eyebrow: "How We Work",
    title: (
      <>
        Planning & <span className="text-primarymain">Discovery</span>
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Planning a project with the client team",
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: "#2ec6ec85" }}
        >
          <ClipboardList className="h-5 w-5" />
        </span>
        <span className="text-sm font-bold text-[#0B2E5C]">
          Planning & Discovery
        </span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        Every project starts with listening. We learn your business, your
        customers and your goals, research your market and your competitors,
        and turn it all into a clear plan — scope, sitemap, timeline and
        cost — agreed with you before any work begins. No guesswork and no
        hidden surprises later: you know exactly what will be built, what it
        costs and when it will be ready.
      </p>
    ),
  },
  {
    eyebrow: "How We Work",
    title: (
      <>
        <span className="text-primarymain">Designing</span>
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Designer working on interface visuals",
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: "#88f02d8d" }}
        >
          <PenTool className="h-5 w-5" />
        </span>
        <span className="text-sm font-bold text-[#0B2E5C]">Designing</span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        Next we sketch wireframes and design the full interface in your
        brand&apos;s colours — every screen, every button, every detail. You
        review the designs with us and we refine them together until they
        feel exactly right. Only when you approve the design do we move to
        building it, so what you see at this stage is what you get at
        launch.
      </p>
    ),
  },
  {
    eyebrow: "How We Work",
    title: (
      <>
        <span className="text-primarymain">Development</span>
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Developer writing code on a laptop",
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: "#ee2ef58a" }}
        >
          <Code2 className="h-5 w-5" />
        </span>
        <span className="text-sm font-bold text-[#0B2E5C]">Development</span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        Then our developers build it with clean, fast and scalable code.
        You are never left in the dark: we share regular progress demos as
        we go, so you can see your product taking shape and give feedback
        early. Everything is tested across devices and browsers before it
        ever reaches your customers.
      </p>
    ),
  },
  {
    eyebrow: "How We Work",
    title: (
      <>
        Launch & <span className="text-primarymain">Support</span>
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Team celebrating a successful launch",
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: "#f5c918e2" }}
        >
          <Rocket className="h-5 w-5" />
        </span>
        <span className="text-sm font-bold text-[#0B2E5C]">
          Launch & Support
        </span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        Finally we deploy, double-check everything live and hand the
        product over to you — with training if you need it. And launch day
        is not goodbye: we stay with you for updates, fixes, improvements
        and growth, keeping your product secure, fast and up to date long
        after it goes live.
      </p>
    ),
  },
];

const AboutServices = () => {
  return (
    <section id="next-section" className="mx-4 max-w-7xl xl:mx-auto">
      <StickyScroll blocks={blocks} />
    </section>
  );
};

export default AboutServices;
