import SimpleBarChart from "@/components/analysis";
import { MESSAGES } from "@/constants/messages";
import { analyticsService } from "@/services/analyticsService";
import { Analytics, CountValue } from "@/types/analytics";
import Image from "next/image";

const DashboardOverview = async () => {
  let countValues: CountValue;
  let viewsByCountry: { name: string; views: number }[] = [];

  try {
    countValues = await analyticsService.fetchCountValues();
    const viewsResponse = await analyticsService.fetchAnalytics();
    viewsByCountry = viewsResponse.map((item: Analytics) => ({
      name: item.country,
      views: item._count.country,
    }));
  } catch (error) {
    console.error(MESSAGES.ANALYTICS.ERROR, error);
    countValues = {
      inbox: 0,
      portfolio: 0,
      career: 0,
      brand: 0,
    };
  }

  const overviewdata = [
    {
      title: "Portfolio",
      num: `${countValues?.portfolio}`,
      href: "/dashboard/portfolio",
      icon: "/icons/portfolio.png",
    },

    {
      title: "Brands",
      num: `${countValues?.brand}`,
      href: "/dashboard/brand",

      icon: "/icons/brand.png",
    },
    {
      title: "Careers",
      num: `${countValues?.career}`,
      href: "/dashboard/career",

      icon: "/icons/career.png",
    },
    {
      title: "Inbox",
      num: `${countValues?.inbox}`,
      href: "/dashboard/quote",

      icon: "/icons/gmail.png",
    },
  ];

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

      <div className="w-full overflow-x-hidden p-4 bg-white rounded-md mt-6 border">
        <SimpleBarChart data={viewsByCountry} />
      </div>
    </div>
  );
};

export default DashboardOverview;
