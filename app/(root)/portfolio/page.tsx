import React from "react";
import Works from "./works";
import Cta from "../home/cta";
import Testimonials from "../home/testimonials";

const page = () => {
  return (
    <div className="lg:mt-32  mt-26 md:space-y-20 space-y-10">
      <div className="max-w-7xl xl:mx-auto mx-4">
        <div className="flex flex-col justify-center items-center">
        <h2 className="lg:text-4xl sm:text-3xl text-2xl font-bold text-center">
            Some of Our{" "}
            <span className="text-gradient ">Recent Work</span>
          </h2>
        <p className=" text-lighttext mt-2 text-center sm:text-base text-sm">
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
