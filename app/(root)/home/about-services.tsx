"use client";
import PrimaryButton from "@/components/button/primary-button";
import StickyScroll, { StickyScrollBlock } from "@/components/ui/sticky-scroll";
import { Icon } from "@iconify/react";
import { Award, CheckCircle2 } from "lucide-react";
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
          Keep scrolling — our services
          <span className="inline-block animate-bounce">↓</span>
        </p>
      </div>
    ),
  },
  {
    eyebrow: "Our Services",
    title: (
      <>
        Web <span className="text-primarymain">Development</span>
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Web development code on a laptop",
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: "#2ec6ec85" }}
        >
          <Icon icon="streamline-plump:web" width="20" height="20" />
        </span>
        <span className="text-sm font-bold text-[#0B2E5C]">Web Development</span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        We offer a wide range of web development services, including website
        design, development, and maintenance. Our team of experienced
        developers is dedicated to providing high-quality work that meets your
        needs. From business websites and e-commerce stores to custom web
        applications, we build fast, secure and mobile-friendly products with
        clean, modern code. Every project is optimized for search engines and
        performance, so your site loads quickly and ranks better. And with
        ongoing support and maintenance after launch, your website keeps
        growing with your business.
      </p>
    ),
  },
  {
    eyebrow: "Our Services",
    title: (
      <>
        Mobile App <span className="text-primarymain">Development</span>
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Mobile app on a phone",
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: "#88f02d8d" }}
        >
          <Icon icon="radix-icons:mobile" width="20" height="20" />
        </span>
        <span className="text-sm font-bold text-[#0B2E5C]">
          Mobile App Development
        </span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        We offer mobile app development services, including app design,
        development, and maintenance. Our team of experienced developers is
        dedicated to providing high-quality work that meets your needs. We
        design and develop intuitive Android and iOS apps that your customers
        will love to use every day. From the first wireframe to publishing on
        the Play Store and App Store, we handle the complete journey for you.
        Our apps are built for speed, security and smooth performance, even
        as your user base grows, with regular updates and maintenance so your
        app always stays current.
      </p>
    ),
  },
  {
    eyebrow: "Our Services",
    title: (
      <>
        Digital <span className="text-primarymain">Marketing</span>
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Digital marketing analytics on a laptop",
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: "#ee2ef58a" }}
        >
          <Icon icon="fluent-mdl2:market" width="20" height="20" />
        </span>
        <span className="text-sm font-bold text-[#0B2E5C]">
          Digital Marketing
        </span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        We offer digital marketing services, including SEO, PPC, social media
        marketing, and content creation. Our team of experienced marketers is
        dedicated to providing high-quality work that meets your needs. We
        help your brand get found by the right people at the right time,
        turning visitors into loyal customers. With data-driven campaigns and
        clear monthly reporting, you always know exactly what your budget is
        doing. From startups to established companies, we create strategies
        that fit your goals — bringing you more traffic, more leads and more
        sales.
      </p>
    ),
  },
  {
    eyebrow: "Our Services",
    title: (
      <>
        Graphic <span className="text-primarymain">Design</span>
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Graphic design workspace",
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: "#f5c918e2" }}
        >
          <Icon icon="iconoir:design-nib" width="20" height="20" />
        </span>
        <span className="text-sm font-bold text-[#0B2E5C]">Graphic Design</span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        Elevate your brand with our graphic design service, delivering
        captivating visuals that leave a lasting impression on your audience.
        From stunning logos and eye-catching social media graphics to
        professional marketing materials. Our designers blend creativity with
        strategy, so every visual not only looks beautiful but also speaks
        your brand&apos;s language. We design for both digital and print — from
        business cards and brochures to complete brand identity packages.
        Every design is delivered in high quality, ready to use across all
        your platforms, so your brand looks consistent and professional
        everywhere it appears.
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
