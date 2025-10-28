"use client";
import React, { useRef } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import TestimonialCard from "@/app/components/cards/testimonials-card";

const Testimonials = () => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    mobileFirst: true,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="max-w-7xl xl:mx-auto mx-4">
      <div className="flex flex-col justify-center items-center">
        <h2 className=" sm:text-3xl text-xl font-bold text-center">
          What Our {""}
          <span className="text-primarymain  ">Clients</span> Have to Say
        </h2>
        <p className=" text-lighttext mt-2 text-center sm:text-sm text-xs">
          Hear from some of our satisfied clients who have been experienced
        </p>
      </div>

      <div className="md:my-16 my-8 relative">
        <Slider {...settings} ref={sliderRef}>
          {testimonialsdata.map((item, index) => (
            <div key={index} className="px-4">
              <TestimonialCard item={item} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonials;

const testimonialsdata = [
  {
    name: "Saurav Karki",
    company: "Triveni Foods Pvt. Ltd.",
    message:
      "Working with Nepal Tech Innovation was a game changer for our online presence. They completely revamped our e-commerce platform, improving speed, design, and user experience. Their attention to detail and understanding  were truly impressive.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=761",
  },
  {
    name: "Aakriti Shrestha",
    company: "Everest Adventure Tours",
    message:
      "The team at Nepal Tech Innovation developed a seamless booking system for our tour website. Their combination of creativity and technical expertise helped us attract more customers and simplify operations.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=761",
  },
  {
    name: "Ritesh Maharjan",
    company: "Point  Pvt. Ltd.",
    message:
      "We partnered with Nepal Tech Innovation to optimize our frontend architecture. Their approach to clean, modular React code significantly improved our website’s performance and maintainability.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=761",
  },
  {
    name: "Sneha Lama",
    company: "Himalayan Crafts",
    message:
      "Nepal Tech Innovation helped us build a stunning portfolio site that beautifully showcases our handmade crafts. Their team not only understood our goals but also guided us on digital marketing strategies post-launch.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=761",
  },
];
