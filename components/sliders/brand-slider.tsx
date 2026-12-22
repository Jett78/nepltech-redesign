"use client";
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Image from "next/image";
import { Brand } from "@/types/brand";

const BrandSlider = ({ brand }: { brand: Brand[] }) => {
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 600,
    pauseOnHover: true,
    pauseOnFocus: true,
    draggable: true,
    swipe: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    cssEase: "ease",

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 550,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <main>
      {brand.length > 6 ? (
        <div>
          <Slider {...settings}>
            {brand.map((item, index) => (
              <div key={index} className="brand-logo-card bg-white px-4 py-2 rounded-md mx-4">
                <figure className="px-2">
                  <Image
                    src={item.imageUrl}
                    height={300}
                    width={300}
                    alt="brand"
                    sizes="104px"
                    quality={70}
                    loading="lazy"
                    className="w-26 mx-auto h-20 object-contain"
                  />
                </figure>
              </div>
            ))}
          </Slider>
        </div>
      ) : (
        <div className="grid md:grid-cols-6 sm:grid-cols-5 grid-cols-3 gap-6 ">
          {brand.map((item, index) => (
            <div
              key={index}
              className="brand-logo-card bg-white ease-in-out duration-100 hover:scale-105 px-4 py-2 rounded-md"
            >
              <Image
                src={item.imageUrl}
                height={300}
                width={300}
                alt="brand"
                sizes="104px"
                quality={70}
                loading="lazy"
                className="w-26 mx-auto h-20 object-contain"
              />
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default BrandSlider;
