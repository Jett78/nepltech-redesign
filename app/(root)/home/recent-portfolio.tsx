import PortfolioSlider from "@/app/components/cards/sliders/portfolio-slider";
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
        <h2 className=" sm:text-3xl text-xl font-bold text-center">
          Recent
          <span className="text-primarymain "> Works</span>
        </h2>
        <p className=" mt-2 font-medium text-lighttext text-center text-xs">
          Prices may vary depending on the scope of work and complexity of the
          project.
        </p>
      </div>

      <PortfolioSlider portfolio={portfolio} />
    </div>
  );
};

export default RecentPortfolio;
