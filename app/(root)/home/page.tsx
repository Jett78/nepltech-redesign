import React from "react";
import Services from "./services";
import Brands from "./brands";
import Testimonials from "./testimonials";
import Cta from "./cta";
import CountStats from "../about/count-stats";
import RecentPortfolio from "./recent-portfolio";
import Hero2 from "./hero2";

const Homemain = () => {
  return (
    <div>
      {/* <Hero /> */}
      <Hero2 />

      <div className="lg:space-y-20 md:space-y-16 space-y-10 md:mt-12 mt-8">
        {/* <WhoWeAre /> */}
        <Services />
        <CountStats />
        <RecentPortfolio />
        <Brands />
        <Testimonials />
        <Cta />
      </div>
      {/* <Marquee /> */}
    </div>
  );
};

export default Homemain;
