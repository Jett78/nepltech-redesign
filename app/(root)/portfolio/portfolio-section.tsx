"use client";
import React, { useState } from "react";
import useSWR from "swr";
import PortfolioCard from "@/app/components/cards/portfolio-card";
import NoData from "@/app/dashboard/no-data";
import { portfolioService } from "@/services/portfolio-service";
import { Portfolio } from "@/types/portfolio";
import { MESSAGES } from "@/constants/messages";

interface Props {
  categories: string[];
}

const fetcher = async (category: string) => {
  try {
    if (category === "all") {
      const all = await portfolioService.fetchAllPortfolio();
      return all.filter((p: Portfolio) => p.isPublished);
    } else {
      const res = await portfolioService.fetchPortfolioByCategory(category);
      return res.filter((p: Portfolio) => p.isPublished);
    }
  } catch (error) {
    console.error(MESSAGES.PORTFOLIO.ERROR, error);
    return [];
  }
};

const PortfolioSection: React.FC<Props> = ({ categories }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: portfolio = [], isLoading } = useSWR(
    ["portfolio", selectedCategory],
    () => fetcher(selectedCategory),
    { revalidateOnFocus: false }
  );

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <>
      <div className="flex flex-wrap justify-center mb-8 gap-4">
        <button
          className={`px-4 py-2 rounded-md border font-medium md:text-base text-sm ${
            selectedCategory === "all" ? "bg-blue-500 text-white" : "bg-white"
          }`}
          onClick={() => handleCategoryClick("all")}
        >
          All
        </button>

        {categories.map((cat, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-md border font-medium md:text-base text-sm capitalize ${
              selectedCategory === cat ? "bg-blue-500 text-white" : "bg-white"
            }`}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat.replace(/-/g, " ")}
          </button>
        ))}
      </div>

      {/* Loading Skeleton */}
      {isLoading ? (
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-8">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx}>
              <div className="border bg-white p-3 rounded-md animate-pulse">
                <div className="overflow-hidden rounded-md bg-gray-200 h-72 w-full"></div>
                <div className="mt-4 mx-2 flex justify-between items-center">
                  <div className="space-y-2">
                    <div className="h-4 w-32 bg-gray-200 rounded"></div>
                    <div className="h-3 w-20 bg-gray-200 rounded"></div>
                  </div>
                  <div className="h-6 w-6 bg-gray-200 rounded-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : portfolio.length > 0 ? (
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-8">
          {portfolio.map((item: Portfolio, index: number) => (
            <PortfolioCard key={index} item={item} />
          ))}
        </div>
      ) : (
        <NoData />
      )}
    </>
  );
};

export default PortfolioSection;
