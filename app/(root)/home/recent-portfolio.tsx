import PortfolioSlider from "@/components/sliders/portfolio-slider";
import BlurText from "@/components/animated-heading";
import { MESSAGES } from "@/constants/messages";
import { portfolioService } from "@/services/portfolio-service";
import { Portfolio } from "@/types/portfolio";

const RecentPortfolio = async () => {
  let portfolio: Portfolio[] = [];
  try {
    portfolio = await portfolioService.fetchAllPortfolio();
  } catch (error) {
    console.error(MESSAGES.PORTFOLIO.ERROR, error);
    portfolio = [];
  }
  return (
    <div className="max-w-7xl xl:mx-auto mx-4">
      <div className="flex flex-col justify-center items-center">
        <span className="rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
          Our Portfolio
        </span>
        <h2 className="mt-5 text-center text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
          <BlurText text="Recent Works" accentWords={["Works"]} />
        </h2>
        <span className="mt-5 flex gap-1.5">
          <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
          <span className="h-1.5 w-5 rounded-full bg-primarymain" />
        </span>
        <p className="mt-4 max-w-xl text-center text-sm text-zinc-500">
          A glimpse of the websites, apps and brands we have recently
          designed and built for our clients.
        </p>
      </div>

      <PortfolioSlider portfolio={portfolio} />
    </div>
  );
};

export default RecentPortfolio;
