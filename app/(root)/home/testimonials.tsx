"use client";
import React, { useEffect, useRef, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import TestimonialCard from "@/app/components/cards/testimonials-card";
import { testimonialService } from "@/services/testimonial-service";
import { MESSAGES } from "@/constants/messages";
import { Testimonial } from "@/types/testimonial";
import Loading from "@/app/loading";
import NoData from "@/app/dashboard/no-data";

const Testimonials = () => {
  const [testimonial, setTestimonial] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTestimonial = async () => {
      try {
        setLoading(true);
        const res = await testimonialService.fetchAllTestimonial();
        setTestimonial(res);
      } catch (error) {
        console.error(MESSAGES.TESTIMONIAL.ERROR, error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonial();
  }, []);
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

  if (loading) return <Loading />;
  return (
    <div className="max-w-7xl xl:mx-auto mx-4">
      <div className="flex flex-col justify-center items-center">
        <h2 className=" sm:text-3xl text-xl font-bold text-center">
          What Our {""}
          <span className="text-primarymain  ">Clients</span> Have to Say
        </h2>
        <p className=" mt-2 font-medium text-lighttext text-center text-xs">
          Hear from some of our satisfied clients who have been experienced
        </p>
      </div>

      <div className="md:my-16 my-8 relative">
        {testimonial.length > 1 ? (
          <Slider {...settings} ref={sliderRef}>
            {testimonial.map((item, index) => (
              <div key={index} className="px-4">
                <TestimonialCard item={item} />
              </div>
            ))}
          </Slider>
        ) : testimonial.length === 1? (
          <div className="grid grid-cols-2 gap-6">
            {testimonial.map((item, index) => (
              <div key={index} className="px-4">
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <NoData/>
        )}
      </div>
    </div>
  );
};

export default Testimonials;
