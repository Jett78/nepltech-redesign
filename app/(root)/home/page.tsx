import React from "react";
import Hero from "./hero";
import Services from "./services";
import TechStack from "./tech-stack";
import Brands from "./brands";
import Testimonials from "./testimonials";
import Cta from "./cta";
import CountStats from "../about/count-stats";

const Homemain = () => {
  return (
    <div>
      <Hero />
      <div className="space-y-32">
        <Services />
        <CountStats />
        <TechStack />
        <Brands />
        <Cta />
        <Testimonials />
      </div>
    </div>
  );
};

export default Homemain;
