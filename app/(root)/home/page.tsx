import React from "react";
import Brands from "./brands";
import Cta from "./cta";
import CountStats from "../about/count-stats";
import RecentPortfolio from "./recent-portfolio";
import Hero from "./hero";
import AboutServices from "./about-services";
import FaqTestimonials from "./faq-testimonials";

const Homemain = () => {
  return (
    <div>
      <Hero />
      <div className="lg:space-y-20 md:space-y-16 space-y-10 md:mt-12 mt-8">
        <AboutServices />
        <CountStats />
        <RecentPortfolio />
        <Brands />
        <FaqTestimonials />

        <Cta />
      </div>
    </div>
  );
};

export default Homemain;
