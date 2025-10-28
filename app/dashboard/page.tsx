import Analysis from "@/components/analysis";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 ">
        {overviewdata.map((item, index) => (
          <div
            key={index}
            className={`bg-white hover:bg-secondarymain/10 ease-in-out duration-200  border border-primarymain/20   p-4 rounded-md  shadow-sm`}
          >
            <div className="flex justify-between pointer-events-none">
              <h2 className="text-base font-semibold text-secondarymain">
                {item.title}
              </h2>
              <Image src={item.icon} alt={item.title} width={40} height={40} />
            </div>

            <h2 className="text-2xl font-bold mt-6 text-primarymain pointer-events-none">
              {item.num}
            </h2>
          </div>
        ))}
      </div>

      <Analysis />
    </div>
  );
};

export default page;

const overviewdata = [
  {
    title: "Portfolio",
    num: `15`,
    icon: "/icons/portfolio.png",
  },
  {
    title: "Brands",
    num: "8",
    icon: "/icons/brand.png",
  },
  {
    title: "Packages",
    num: "3",
    icon: "/icons/price.png",
  },
  {
    title: "Inboxes",
    num: "5",
    icon: "/icons/gmail.png",
  },
];
