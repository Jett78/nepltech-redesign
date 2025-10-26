import React from "react";
import CompanyStory from "./company-story";
import Cta from "../home/cta";

const page = () => {
  return (
    <div className="lg:mt-32  mt-26 md:space-y-20 space-y-10">
      <CompanyStory />
      <Cta />
    </div>
  );
};

export default page;
