"use client";
import React, { useRef } from "react";
import TestimonialCard from "../testimonials-card";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import NoData from "@/app/dashboard/no-data";
import { Testimonial } from "@/types/testimonial";

const TestimonialSlider = ({ testimonial }: { testimonial: Testimonial[] }) => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    mobileFirst: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768,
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
        {testimonial.length > 1 ? (
          <Slider {...settings} ref={sliderRef}>
            {testimonial.map((item, index) => (
              <div key={index} className="px-4">
                <TestimonialCard item={item} />
              </div>
            ))}
          </Slider>
        ) : testimonial.length === 1 ? (
          <div className="grid grid-cols-2 gap-6">
            {testimonial.map((item, index) => (
              <div key={index} className="px-4">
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
