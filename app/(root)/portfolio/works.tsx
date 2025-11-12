// Works.tsx (Server Component)
import React from "react";
import { portfolioService } from "@/services/portfolio-service";
import PortfolioSection from "./portfolio-section";
import { MESSAGES } from "@/constants/messages";

const Works = async () => {
  let categories: [] = [];

  try {
    categories = await portfolioService.fetchAllPortfolioCategory();
  } catch (error) {
    console.error(MESSAGES.PORTFOLIO.ERROR, error);
    categories = [];
  }

  return (
    <div className="my-12">
      <PortfolioSection categories={categories} />
    </div>
  );
};

export default Works;
