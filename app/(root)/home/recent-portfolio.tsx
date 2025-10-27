"use client";
import PortfolioCard from "@/app/components/cards/portfolio-card";
import { Icon } from "@iconify/react";
import { div } from "motion/react-client";
import Link from "next/link";
import React, { useRef } from "react";
import Slider from "react-slick";

const RecentPortfolio = () => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    infinite: true,
    speed: 800,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    centerMode: true,
    dots: false,
    arrows: false,
    centerPadding: "0px",
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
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
        <h2 className="lg:text-4xl sm:text-3xl text-2xl font-bold text-center">
          Recent
          <span className="text-gradient "> Works</span>
        </h2>
        <p className=" text-lighttext mt-2 text-center sm:text-base text-sm">
          Prices may vary depending on the scope of work and complexity of the
          project.
        </p>
      </div>

      <section className="md:my-16 my-8">
        {workdata.length > 4 ? (
          <div className="relative">
            <Slider {...settings} ref={sliderRef} className=" md:my-20 my-10">
              {workdata.map((item, index) => (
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
              <button className="w-fit mt-10 mx-auto rounded-full bg-secondarymain/80 hover:bg-secondarymain ease-in-out duration-200 px-4 py-2 text-white text-sm font-medium flex items-center gap-2">
                <Icon icon="stash:arrow-right-duotone" width="24" height="24" />{" "}
                See More
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-6">
            {workdata.map((item, index) => (
              <div key={index}>
                <PortfolioCard item={item} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default RecentPortfolio;

const workdata = [
  {
    img: "https://images.unsplash.com/photo-1695634621121-691d54259d37?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "La Cosmetics",
  },
  {
    img: "https://images.unsplash.com/photo-1649000808933-1f4aac7cad9a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "Himalayan Garment",
  },
  {
    img: "https://images.unsplash.com/photo-1676285436418-e6bc92a45fdb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "Young Forever",
  },
  {
    img: "https://images.unsplash.com/photo-1622465911894-1e73cbdc293a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    name: "News Portal",
  },
  {
    img: "https://images.unsplash.com/photo-1559650956-f5ce6186cc4d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1181",
    name: "La Cosmetics",
  },
  //   {
  //     img: "https://images.unsplash.com/photo-1548611716-4e35f54e6217?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  //     name: "La Cosmetics",
  //   },
];
