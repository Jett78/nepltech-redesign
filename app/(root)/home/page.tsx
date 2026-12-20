import React from "react";
import Brands from "./brands";
import Cta from "./cta";
import CountStats from "../about/count-stats";
import RecentPortfolio from "./recent-portfolio";
import Hero from "./hero";
import CreativeScroll from "./creative-scroll";
import AboutServices from "./about-services";
import HowWeWork from "./how-we-work";
import Faq from "./faq";
import Testimonials from "./testimonials";
import FreeAuditBanner from "./free-audit-banner";
import { getAboutPage } from "@/lib/about-page";

const Homemain = async () => {
  const about = await getAboutPage();
  return (
    <div>
      <Hero content={about} />
      {/* <CreativeScroll /> */}
      <div className="lg:space-y-20 md:space-y-16 space-y-10 md:mt-12 mt-6">
        <AboutServices content={about} />
        {/* <HowWeWork /> */}
        <CountStats stats={about.stats} />
        <RecentPortfolio />
        <div>
          <Brands />
          <Faq />
        </div>
        <FreeAuditBanner />
        <Cta />
        <Testimonials />

      </div>
    </div>
  );
};

export default Homemain;
