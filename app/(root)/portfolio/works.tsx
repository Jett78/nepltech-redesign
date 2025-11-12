// Works.tsx (Server Component)
import React from "react";
import { portfolioService } from "@/services/portfolio-service";
import PortfolioSection from "./portfolio-section";

const Works = async () => {
  const categories = await portfolioService.fetchAllPortfolioCategory();

  return (
    <div className="my-12">
      <PortfolioSection categories={categories} />
    </div>
  );
};

export default Works;
