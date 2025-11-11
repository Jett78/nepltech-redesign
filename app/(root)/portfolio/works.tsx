import PortfolioCard from "@/app/components/cards/portfolio-card";
import NoData from "@/app/dashboard/no-data";
import { MESSAGES } from "@/constants/messages";
import { portfolioService } from "@/services/portfolio-service";
import { Portfolio } from "@/types/portfolio";
import React from "react";

const Works = async () => {
  let portfolio: Portfolio[] = [];
  try {
    const res = await portfolioService.fetchAllPortfolio();
    portfolio = res.filter((p: Portfolio) => p.isPublished) || [];
  } catch (error) {
    console.error(MESSAGES.PORTFOLIO.ERROR, error);
    portfolio = [];
  }

  return (
    <div className=" my-12">
      {portfolio.length > 0 ? (
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-8">
          {portfolio?.map((item, index) => (
            <div key={index}>
              <PortfolioCard item={item} />
            </div>
          ))}
        </div>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default Works;
