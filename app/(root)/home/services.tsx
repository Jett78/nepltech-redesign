import { Icon } from "@iconify/react";
import React from "react";

const Services = () => {
  return (
    <section id="next-section" className="bg-[#F4F8FE] py-16 md:py-20">
      <div className="mx-4 max-w-7xl xl:mx-auto">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
            Our Services
          </span>
          <h2 className="mt-5 text-center text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
            We provide {""}
            <span className="text-primarymain">Best IT Services</span>
          </h2>
          <span className="mt-5 flex gap-1.5">
            <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
            <span className="h-1.5 w-5 rounded-full bg-primarymain" />
          </span>
          <p className="mt-4 max-w-xl text-center text-sm font-medium text-lighttext">
            We are a purpose-driven company offering cost-effective marketing
            tools for ambitious individuals and teams.
          </p>
        </div>

        <div className="my-12 grid grid-cols-1 gap-7 md:grid-cols-2 md:my-14">
          {servicesdata.map((item, index) => (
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

const servicesdata = [
  {
    title: "Web Development",
    description:
      "We offer a wide range of web development services, including website design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs.",
    icon: <Icon icon="streamline-plump:web" width="26" height="26" />,
    Color: "#2ec6ec85",
  },
  {
    title: "Mobile App Development",
    description:
      "We offer mobile app development services, including app design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs.",
    icon: <Icon icon="radix-icons:mobile" width="26" height="26" />,
    Color: "#88f02d8d",
  },
  {
    title: "Digital Marketing",
    description:
      "We offer digital marketing services, including SEO, PPC, social media marketing, and content creation. Our team of experienced marketers is dedicated to providing high-quality work that meets your needs.",
    icon: <Icon icon="fluent-mdl2:market" width="26" height="26" />,
    Color: "#ee2ef58a",
  },

  {
    title: "Graphic Design",
    description:
      "Elevate your brand with our graphic design service, delivering captivating visuals that leave a lasting impression on your audience. From stunning logos and eye-catching social media graphics to professional marketing materials.",
    icon: <Icon icon="iconoir:design-nib" width="26" height="26" />,
    Color: "#f5c918e2",
  },
];
