import React from "react";
import Brands from "./brands";
import Cta from "./cta";
import CountStats from "../about/count-stats";
import RecentPortfolio from "./recent-portfolio";
import Hero from "./hero";
import CreativeScroll from "./creative-scroll";
import AboutServices from "./about-services";
import Faq from "./faq";
import Testimonials from "./testimonials";

const Homemain = () => {
  return (
    <div>
      <Hero />
      <CreativeScroll />
      <div className="lg:space-y-20 md:space-y-16 space-y-10 md:mt-12 mt-8">
        <AboutServices />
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
