"use client";
import { Icon } from "@iconify/react";
import React, { useRef, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Portfolio } from "@/types/portfolio";
import NoData from "@/app/dashboard/no-data";
import PrimaryButton from "../button/primary-button";
import PortfolioCard from "../cards/portfolio-card";

const PortfolioSlider = ({ portfolio }: { portfolio: Portfolio[] }) => {
  const sliderRef = useRef<Slider | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const settings = {
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    cssEase: "linear",
    pauseOnHover: false,
    pauseOnFocus: false,

    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2,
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
                  <div
                    key={index}
                    className="px-2"
                    onMouseEnter={() => setHovered(index)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <PortfolioCard
                      item={item}
                      dimmed={hovered !== null && hovered !== index}
                    />
                  </div>
                ))}{" "}
              </Slider>

              <div className="absolute top-1/2 -translate-y-1/2 -left-2">
                <button
                  name="prev-arrow"
                  onClick={handlePrev}
                  className="cursor-pointer rounded-full bg-[#0B2E5C] text-white p-3 hover:bg-primarymain hover:scale-110 ease-in-out duration-300 text-lg"
                >
                  <Icon icon="iconamoon:arrow-left-2-light" />
                </button>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 -right-2">
                <button
                  name="next-arrow"
                  onClick={handleNext}
                  className="cursor-pointer rounded-full bg-[#0B2E5C] text-white p-3 hover:bg-primarymain hover:scale-110 ease-in-out duration-300 text-lg"
                >
                  <Icon icon="iconamoon:arrow-right-2-light" />
                </button>
              </div>

              <div className="flex justify-center ">
                <PrimaryButton title="View All Works" href="/portfolio" />
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 gap-6">
              {portfolio.map((item, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <PortfolioCard
                    item={item}
                    dimmed={hovered !== null && hovered !== index}
                  />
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
