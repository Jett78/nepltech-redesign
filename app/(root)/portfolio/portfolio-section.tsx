"use client";
import React, { useState } from "react";
import useSWR from "swr";
import NoData from "@/app/dashboard/no-data";
import { portfolioService } from "@/services/portfolio-service";
import { Portfolio } from "@/types/portfolio";
import { MESSAGES } from "@/constants/messages";
import { motion } from "framer-motion";
import PortfolioCard from "@/components/cards/portfolio-card";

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
      <div className="flex flex-wrap justify-center mb-8 gap-2 md:gap-4 relative">
        {/* ALL tab */}
        <button
          onClick={() => handleCategoryClick("all")}
          className={`relative px-4 py-1.5 md:py-2 rounded-md text-sm md:text-base font-medium ${
            selectedCategory === "all"
              ? "text-white"
              : "text-slate-600 hover:text-slate-800 bg-white border"
          }`}
        >
          <span className="relative z-2">All</span>

          {selectedCategory === "all" && (
            <motion.span
              layoutId="portfolio-pill"
              transition={{ type: "spring", duration: 0.5 }}
              className="absolute inset-0 bg-blue-500 rounded-md"
            />
          )}
        </button>

        {/* Dynamic category tabs */}
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`relative px-4 py-1.5 md:py-2 rounded-md text-sm md:text-base font-medium capitalize ${
              selectedCategory === cat
                ? "text-white"
                : "text-slate-600 hover:text-slate-800 bg-white border"
            }`}
          >
            <span className="relative z-2">{cat.replace(/-/g, " ")}</span>

            {selectedCategory === cat && (
              <motion.span
                layoutId="portfolio-pill"
                transition={{ type: "spring", duration: 0.5 }}
                className="absolute inset-0 bg-blue-500 rounded-md"
              />
            )}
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
