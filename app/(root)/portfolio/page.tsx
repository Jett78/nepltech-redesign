import React from "react";
import Works from "./works";
import Cta from "../home/cta";
import Testimonials from "../home/testimonials";

const page = () => {
  return (
    <div className="mt-32 space-y-20">
      <div>
        <div className="flex flex-col justify-center items-center">
          <h2 className="font-semibold text-4xl ">
            Some of Our{" "}
            <span className="text-gradient ">Recent Work</span>
          </h2>
          <p className="font-medium text-lighttext mt-2">
            Prices may vary depending on the scope of work and complexity of the
            project.
          </p>
        </div>

        <Works />
      </div>
      <Testimonials />
      <Cta />
    </div>
  );
};

export default page;
