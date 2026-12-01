"use client";
import React, { useRef } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import NoData from "@/app/dashboard/no-data";
import { Testimonial } from "@/types/testimonial";
import TestimonialCard from "../cards/testimonials-card";

const TestimonialSlider = ({ testimonial }: { testimonial: Testimonial[] }) => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 600,
    pauseOnHover: true,
    pauseOnFocus: true,
    draggable: true,
    swipe: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    cssEase: "ease",

    responsive: [
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 550,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div>
      <div className="md:my-16 my-8 relative">
        {testimonial.length > 2 ? (
          <Slider {...settings} ref={sliderRef}>
            {testimonial.map((item, index) => (
              <div key={index} className="px-2">
                <TestimonialCard item={item} />
              </div>
            ))}
          </Slider>
        ) : testimonial.length === 2 ? (
          <div className="grid grid-cols-2 gap-6">
            {testimonial.map((item, index) => (
              <div key={index} className="px-2">
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <NoData />
        )}
      </div>
    </div>
  );
};

export default TestimonialSlider;
