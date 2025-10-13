"use client";
import React, { useState } from "react";
import CodingPricing from "./coding-price";
import WordpressPricing from "./wordpress-pricing";
import Cta from "../home/cta";
import Testimonials from "../home/testimonials";

const Pricing = () => {
  const [selected, setSelected] = useState("Coding");
  return (
    <main className="flex flex-col gap-y-10">
      <div className="mt-32 mb-10 space-y-4 max-w-5xl xl:mx-auto mx-4 flex flex-col items-center">
        <div className="flex flex-col justify-center items-center">
          <h2 className="font-semibold text-4xl ">
            Web Developmenet{" "}
            <span className="text-gradient font-serif">Packages</span>
          </h2>
          <p className="mt-2">
            Prices may vary depending on the scope of work and complexity of the
            project.
          </p>
        </div>

        <div className="flex justify-center gap-3 bg-gray-100 p-2 rounded-xl">
          <button
            onClick={() => setSelected("Coding")}
            className={`px-5 py-2 rounded-lg font-medium transition-all duration-300 ${
              selected === "Coding"
                ? "bg-primarymain text-white"
                : "bg-transparent text-gray-700 hover:text-primarymain"
            }`}
          >
            Coding
          </button>

          <button
            onClick={() => setSelected("Wordpress")}
            className={`px-5 py-2 rounded-lg font-medium transition-all duration-300 ${
              selected === "Wordpress"
                ? "bg-primarymain text-white"
                : "bg-transparent text-gray-700 hover:text-primarymain"
            }`}
          >
            Wordpress
          </button>
        </div>

        <div className="">
          {selected === "Coding" ? <CodingPricing /> : <WordpressPricing />}
        </div>
      </div>
      <Testimonials />
      <Cta />
    </main>
  );
};

export default Pricing;
