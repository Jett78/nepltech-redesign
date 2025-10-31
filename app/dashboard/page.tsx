"use client";
import Analysis from "@/components/analysis";
import Image from "next/image";

const DashboardOverview = () => {
  return (
    <div>
      <div className="grid lg:grid-cols-4 grid-cols-2  gap-4 ">
        {overviewdata.map((item, index) => (
          <div
            key={index}
            className={`${
              index === 0
                ? "bg-blue-400/80"
                : index === 1
                ? "bg-orange-400/80"
                : index === 2
                ? "bg-green-400/80"
                : "bg-rose-400/80"
            }  md:p-4 p-2 rounded-md`}
          >
            <div className="flex justify-between pointer-events-none">
              <h2 className="sm:text-sm text-xs font-semibold text-white">
                {item.title}
              </h2>
              <Image src={item.icon} alt={item.title} width={34} height={34} />
            </div>

            <h2 className="md:text-xl text-lg font-bold mt-6  pointer-events-none text-white">
              {item.num}
            </h2>
          </div>
        ))}
      </div>

      <Analysis />
    </div>
  );
};

export default DashboardOverview;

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
