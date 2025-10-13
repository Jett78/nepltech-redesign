import React from "react";
import CompanyStory from "./company-story";
import Cta from "../home/cta";

const page = () => {
  return (
    <div className="mt-28 space-y-20">
      <CompanyStory />
      <Cta />
    </div>
  );
};

export default page;
