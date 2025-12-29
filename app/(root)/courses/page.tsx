import CourseCard from "@/components/cards/course-card";
import React from "react";

const page = () => {
  return (
    <div className="lg:mt-32  mt-26 md:space-y-20 space-y-10">
      <div className="max-w-7xl xl:mx-auto mx-4">
        <div className="flex flex-col justify-center items-center">
          <h2 className=" sm:text-3xl text-xl font-bold text-center">
            Learn <span className="text-primarymain ">Skills</span> That Matter
          </h2>
          <p className=" mt-2 font-medium text-lighttext text-center text-xs">
            Our courses are crafted to help you grow, upskill, and stay ahead in
            a fast-changing world.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-8 my-12">
          <CourseCard />
        </div>
      </div>
    </div>
  );
};

export default page;
