"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import React, { useRef } from "react";
import PortfolioCard from "../portfolio-card";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Portfolio } from "@/types/portfolio";
import NoData from "@/app/dashboard/no-data";

const PortfolioSlider = ({ portfolio }: { portfolio: Portfolio[] }) => {
  const sliderRef = useRef<Slider | null>(null);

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
    <div>
      {portfolio.length > 0 ? (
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

export default PortfolioSlider;
