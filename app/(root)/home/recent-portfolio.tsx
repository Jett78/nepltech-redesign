"use client";
import PortfolioCard from "@/app/components/cards/portfolio-card";
import NoData from "@/app/dashboard/no-data";
import Loading from "@/app/loading";
import { MESSAGES } from "@/constants/messages";
import { portfolioService } from "@/services/portfolio-service";
import { Portfolio } from "@/types/portfolio";
import { Icon } from "@iconify/react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick";

const RecentPortfolio = () => {
  const sliderRef = useRef<Slider | null>(null);
  const [portfolio, setPortfolio] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        const res = await portfolioService.fetchAllPortfolio();
        const result = res.filter((p: Portfolio) => p.isPublished) || [];
        console.log(result);
        setPortfolio(result);
      } catch (error) {
        if (error instanceof Error) {
          console.error(MESSAGES.PORTFOLIO.ERROR, error);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  const settings = {
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    centerMode: true,
    arrows: false,
    centerPadding: "0px",
    mobileFirst: true,

    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 470,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const handleNext = () => {
    sliderRef.current?.slickNext();
  };

  const handlePrev = () => {
    sliderRef.current?.slickPrev();
  };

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

      {loading ? (
        <div className=" grid lg:grid-cols-3 sm:grid-cols-2 gap-8 md:my-16 my-8">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index}>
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
        <section className="md:my-16 my-8">
          {portfolio.length > 3 ? (
            <div className="relative">
              <Slider {...settings} ref={sliderRef} className=" md:my-20 my-10">
                {portfolio.map((item, index) => (
                  <div key={index} className="px-2">
                    <PortfolioCard item={item} />
                  </div>
                ))}{" "}
              </Slider>

              <div className="absolute top-1/2 -translate-y-1/2 -left-2">
                <button
                  name="prev-arrow"
                  onClick={handlePrev}
                  className="cursor-pointer rounded-full  bg-primarymain/50 shadow-sm   text-white hover:text-white border-primarymain p-3 hover:scale-110 ease-in-out duration-300   text-lg"
                >
                  <Icon icon="iconamoon:arrow-left-2-light" />
                </button>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 -right-2">
                <button
                  name="next-arrow"
                  onClick={handleNext}
                  className="cursor-pointer rounded-full  bg-primarymain/50 shadow-sm   text-white hover:text-white border-primarymain p-3 hover:scale-110 ease-in-out duration-300   text-lg"
                >
                  <Icon icon="iconamoon:arrow-right-2-light" />
                </button>
              </div>

              <Link href="/portfolio">
                <button className="w-fit mt-10 mx-auto rounded-full bg-green-500 hover:bg-secondarymain ease-in-out duration-200 px-4 py-2 text-white text-sm font-medium flex items-center gap-2">
                  <Icon
                    icon="stash:arrow-right-duotone"
                    width="24"
                    height="24"
                  />{" "}
                  See More
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6">
              {portfolio.map((item, index) => (
                <div key={index}>
                  <PortfolioCard item={item} />
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <NoData />
      )}
    </div>
  );
};

export default RecentPortfolio;
