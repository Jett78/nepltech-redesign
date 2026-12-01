import { CometCard } from "@/components/ui/comet-card";
import { Icon } from "@iconify/react";
import React from "react";

const Services = () => {
  return (
    <div id="next-section" className=" max-w-7xl xl:mx-auto mx-4 pt-8">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
          We provide {""}
          <span className="text-primarymain  ">Best IT Services</span>
        </h2>
        <p className=" mt-2 font-medium text-lighttext text-center text-xs">
          We are a purpose-driven company offering cost-effective marketing
          tools for ambitious individuals and teams.
        </p>
      </div>

      {/* <HoverEffect items={servicesdata} /> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:grid-cols-2 md:my-16 my-8">
        {servicesdata.map((item, index) => (
          <div key={index}>
            <CometCard>
              <div className="sm:p-6 p-4 relative z-[2] group bg-secondarymain/70 hover:bg-gradient-to-tr from-primarymain/80 to-secondarymain/80 ease-in-out duration-300 rounded-md flex flex-col gap-4 border border-primarymain/20 hover:border-none">
                <p
                  className="w-fit p-4 rounded-full text-white"
                  style={{ backgroundColor: item.Color }}
                >
                  {item.icon}
                </p>
                <h2 className="font-semibold md:text-lg text-white">{item.title}</h2>
                <p className=" text-white md:text-sm text-xs leading-[1.8]">
                  {item.description}
                </p>
              </div>
            </CometCard>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;

const servicesdata = [
  {
    title: "Web Development",
    description:
      "We offer a wide range of web development services, including website design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs.",
    icon: <Icon icon="streamline-plump:web" width="24" height="24" />,
    Color: "#2ec6ec85",
  },
  {
    title: "Mobile App Development",
    description:
      "We offer mobile app development services, including app design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs.",
    icon: <Icon icon="radix-icons:mobile" width="24" height="24" />,
    Color: "#88f02d8d",
  },
  {
    title: "Digital Marketing",
    description:
      "We offer digital marketing services, including SEO, PPC, social media marketing, and content creation. Our team of experienced marketers is dedicated to providing high-quality work that meets your needs.",
    icon: <Icon icon="fluent-mdl2:market" width="24" height="24" />,
    Color: "#ee2ef58a",
  },

  {
    title: "Graphic Design",
    description:
      "Elevate your brand with our graphic design service, delivering captivating visuals that leave a lasting impression on your audience. From stunning logos and eye-catching social media graphics to professional marketing materials.",
    icon: <Icon icon="iconoir:design-nib" width="24" height="24" />,
    Color: "#f5c918e2",
  },
];
