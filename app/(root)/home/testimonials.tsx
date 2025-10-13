"use client";
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Image from "next/image";
import { Icon } from "@iconify/react";

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <div className="max-w-7xl xl:mx-auto mx-4">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-4xl font-bold">
          What Our {""}
          <span className="text-gradient italic font-serif">Clients</span> Have
          to Say
        </h2>
        <p className="font-medium text-lighttext mt-2">
          Hear from some of our satisfied clients who have been experienced
        </p>
      </div>

      <div className="my-16">
        <Slider {...settings}>
          {testimonialsdata.map((item, index) => (
            <div key={index} className="px-4">
              <div className="relative z-[1] flex flex-col items-center justify-center text-center space-y-8 p-12 border rounded-md  ">
                <Icon
                  icon="icon-park-outline:quote"
                  width="48"
                  height="48"
                  className="mx-auto"
                />
                <p className="w-[80%] mx-auto text-lg text-lighttext">
                  {item.message}
                </p>
                <div className="space-y-2">
                  <Image
                    src={item.avatar}
                    alt="avatar"
                    width={100}
                    height={100}
                    className="h-20 w-20 mx-auto rounded-full object-cover"
                  />
                  <h2 className="text-lg font-medium ">{item.name}</h2>
                  <p className="font-medium text-primarymain">{item.company}</p>
                </div>

                <div className="absolute z-[0] pointer-events-none top-0 h-full w-full bg-[radial-gradient(#6767671f_1px,#f3f3f311_1px)] bg-[size:8px_8px]" />
              </div>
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
      "Working with Nepal Tech Innovation was a game changer for our online presence. They completely revamped our e-commerce platform, improving speed, design, and user experience. Their attention to detail and understanding of our brand were truly impressive.",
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
