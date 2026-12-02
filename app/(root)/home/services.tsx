import { Icon } from "@iconify/react";
import React from "react";

const Services = () => {
  return (
    <section id="next-section" className="bg-[#F4F8FE] py-16 md:py-20">
      <div className="mx-4 max-w-7xl xl:mx-auto">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
            How We Work
          </span>
          <h2 className="mt-5 text-center text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
            From Idea to {""}
            <span className="text-primarymain">Launch</span>
          </h2>
          <span className="mt-5 flex gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
            <span className="h-1.5 w-5 rounded-full bg-primarymain" />
          </span>
          <p className="mt-4 max-w-xl text-center text-sm font-medium text-lighttext">
            Every project follows the same honest rhythm — we plan together,
            design together, build in the open and launch with support. No
            surprises, no disappearing acts.
          </p>
        </div>

        <div className="my-12 grid grid-cols-1 gap-7 md:grid-cols-2 md:my-14">
          {stepsdata.map((item, index) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-secondarymain/15 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-secondarymain/40 sm:p-8"
            >
              <span className="pointer-events-none absolute -right-2 -top-5 select-none text-[6.5rem] font-extrabold leading-none text-secondarymain/[0.06] transition group-hover:text-secondarymain/10">
                0{index + 1}
              </span>
              <span
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                style={{
                  background: `linear-gradient(90deg, ${item.Color}, #164B9F)`,
                }}
              />
              <div className="relative flex items-start gap-5">
                <span
                  className="grid h-14 w-14 flex-none place-items-center rounded-2xl text-white transition duration-300 group-hover:scale-110"
                  style={{ backgroundColor: item.Color }}
                >
                  {item.icon}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#0B2E5C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.8] text-zinc-500">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

const stepsdata = [
  {
    title: "Planning & Discovery",
    description:
      "Every project starts with listening. We learn your business, your customers and your goals, research your market, and turn it all into a clear plan — scope, sitemap, timeline and cost — before any work begins.",
    icon: <Icon icon="lucide:clipboard-list" width="26" height="26" />,
    Color: "#2ec6ec85",
  },
  {
    title: "Designing",
    description:
      "Next we sketch wireframes and design the full interface in your brand's colours. You review every screen with us and we refine together, so the final design is exactly what you approved — no surprises later.",
    icon: <Icon icon="lucide:pen-tool" width="26" height="26" />,
    Color: "#88f02d8d",
  },
  {
    title: "Development",
    description:
      "Then our developers build it with clean, fast and scalable code. You get regular progress demos as we go, and everything is tested across devices and browsers before it ever reaches your customers.",
    icon: <Icon icon="lucide:code" width="26" height="26" />,
    Color: "#ee2ef58a",
  },
  {
    title: "Launch & Support",
    description:
      "We deploy, double-check everything live and hand it over with training if you need it. After launch we stay with you — updates, fixes, improvements and growth — so your product keeps getting better.",
    icon: <Icon icon="lucide:rocket" width="26" height="26" />,
    Color: "#f5c918e2",
  },
];
