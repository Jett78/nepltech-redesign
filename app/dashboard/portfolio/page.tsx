import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import Link from "next/link";
import React from "react";
import { portfolioService } from "@/services/portfolio-service";
import { Portfolio } from "@/types/portfolio";
import DashboardPortfolioCard from "@/app/components/cards/dashboard-cards/dashboard-portfolio-card";
import { MESSAGES } from "@/constants/messages";
import NoData from "../no-data";

const PortfolioPage = async () => {
  let portfolio: Portfolio[] = [];
  try {
    portfolio = await portfolioService.fetchAllPortfolio();
  } catch (error) {
    console.error(MESSAGES.PORTFOLIO.ERROR, error);
    portfolio = [];
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-lg font-semibold text-secondarymain">Portfolio</h2>
        <Link href="/dashboard/portfolio/add">
          <Button className="flex items-center gap-2">
            <Icon icon="gridicons:add" width="20" height="20" />
            Add Portfolio
          </Button>
        </Link>
      </div>

      {portfolio.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {portfolio.map((portfolio) => (
            <DashboardPortfolioCard key={portfolio.id} portfolio={portfolio} />
          ))}
        </div>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default PortfolioPage;
