import { Icon } from "@iconify/react";
import React from "react";

const Services = () => {
  return (
    <div id="next-section" className=" max-w-7xl xl:mx-auto mx-4 pt-14">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-4xl font-bold">
          We provide {""}
          <span className="text-gradient italic font-serif">
            Best IT Services
          </span>{" "}
          for you
        </h2>
        <p className="font-medium text-lighttext mt-2">
          We are a purpose-driven company offering cost-effective marketing
          tools for ambitious individuals and teams, guided by our core values.
        </p>
      </div>

      <section className="grid grid-cols-2 gap-6 mt-16">
        {servicesdata.map((item, index) => (
          <div key={index}>
            <div className="p-6 shadow-sm rounded-md flex flex-col gap-4 border">
              <p
                className="w-fit rounded-full p-3 text-white"
                style={{ backgroundColor: item.Color }}
              >
                {item.icon}
              </p>
              <h2 className="font-semibold text-xl">{item.title}</h2>
              <p className="  text-lighttext">{item.description}</p>
            </div>
          </div>
        ))}
      </section>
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
