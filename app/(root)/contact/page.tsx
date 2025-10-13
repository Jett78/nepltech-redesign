import React from "react";
import ContactInfo from "./contact-info";

const page = () => {
  return (
    <div className="mt-32 max-w-7xl xl:mx-auto mx-4">
      <div className="space-y-2">
        <h3 className="uppercase font-semibold text-primarymain">Contact Us</h3>
        <h2 className="font-semibold text-4xl leading-[1.2]">
          Lets Work{" "}
          <span className="text-gradient italic font-serif">Together</span>{" "}
        </h2>
        <p className=" text-lg text-lighttext ">
          We offer cost-effective marketing tools for ambitious individuals and
          teams, guided by our core values.
        </p>
      </div>

      <ContactInfo />
    </div>
  );
};

export default page;
