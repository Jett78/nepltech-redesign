import RecentWorksSwap from "@/components/sliders/recent-works-swap";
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
    <div className="max-w-7xl xl:mx-auto mx-4 py-8">
      <RecentWorksSwap portfolio={portfolio} />
    </div>
  );
};

export default RecentPortfolio;
