import React from "react";
import Hero from "./hero";
import Services from "./services";
import Brands from "./brands";
import Testimonials from "./testimonials";
import Cta from "./cta";
import CountStats from "../about/count-stats";
import WhoWeAre from "./who-we-are";
import RecentPortfolio from "./recent-portfolio";

const Homemain = () => {
  return (
    <div>
      <Hero />
      <div className="space-y-26 mt-16">
        <WhoWeAre />
        <Services />
        <CountStats />
        {/* <TechStack /> */}
        <RecentPortfolio />
        <Brands />
        <Testimonials />
        <Cta />
      </div>
    </div>
  );
};

export default Homemain;
