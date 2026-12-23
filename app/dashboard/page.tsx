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

  const accents = [
    "border-t-secondarymain",
    "border-t-primarymain",
    "border-t-secondarymain",
    "border-t-[#16a34a]",
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {overviewdata.map((item, index) => (
          <div
            key={index}
            className={`rounded-xl border border-zinc-200 border-t-[3px] bg-white p-5 ${accents[index]}`}
          >
            <div className="flex items-start justify-between">
              <h2 className="text-3xl font-extrabold text-[#0B2E5C]">
                {item.num}
              </h2>
              <span className="rounded-full bg-secondarymain/10 p-2">
                <Image src={item.icon} alt={item.title} width={22} height={22} />
              </span>
            </div>
            <p className="mt-1 text-[13px] font-medium text-zinc-500">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 w-full overflow-x-hidden rounded-xl border border-zinc-200 bg-white p-5">
        <h2 className="mb-4 text-[15px] font-bold text-[#0B2E5C]">
          Visitors by Country
        </h2>
        <SimpleBarChart data={viewsByCountry} />
      </div>
    </div>
  );
};

export default DashboardOverview;
