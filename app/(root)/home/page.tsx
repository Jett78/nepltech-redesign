import React from "react";
import Services from "./services";
import Brands from "./brands";
import Testimonials from "./testimonials";
import Cta from "./cta";
import CountStats from "../about/count-stats";
import RecentPortfolio from "./recent-portfolio";
import Hero from "./hero";
import AboutUs from "./about";
import Faq from "./faq";

const Homemain = () => {
  return (
    <div>
      <Hero />
      <div className="lg:space-y-20 md:space-y-16 space-y-10 md:mt-12 mt-8">
        <Services />
        <AboutUs />
        <CountStats />
        <RecentPortfolio />
        <div>
          <Brands />
          <Faq />
        </div>
        <Testimonials />

        <Cta />
      </div>
    </div>
  );
};

export default Homemain;
