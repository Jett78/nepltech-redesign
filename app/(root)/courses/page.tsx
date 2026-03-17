import CourseCard from "@/components/cards/course-card";
import CoursePageWrapper from "./CoursePageWrapper";
import { MESSAGES } from "@/constants/messages";
import { courseService } from "@/services/course-service";
import { Course } from "@/types/course";
import Image from "next/image";
import React from "react";

const page = async () => {
  let courses: Course[] = [];

  try {
    courses = await courseService.fetchAllCourse();
  } catch (error) {
    console.error(MESSAGES.COURSE.ERROR, error);
    courses = [];
  }

  return (
    <CoursePageWrapper>
      <div className="lg:mt-32 mt-26 md:space-y-20 space-y-10">
        <div className="max-w-7xl xl:mx-auto mx-4">
          <div className="flex flex-col justify-center items-center">
            <h2 className="sm:text-3xl text-xl font-bold text-center">
              Learn <span className="text-primarymain">Skills</span> That Matter
            </h2>
            <p className="mt-2 font-medium text-lighttext text-center text-xs">
              Our courses are crafted to help you grow, upskill, and stay ahead
              in a fast-changing world.
            </p>
          </div>

          {courses.length > 0 ? (
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-8 my-12">
              {courses.map((course, index) => (
                <div key={index}>
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          ) : (
            <div className="h-[60vh] flex flex-col justify-center items-center my-10">
              <Image src="/nojob.png" alt="no data" width={300} height={300} />
              <h3 className="font-medium md:text-base tracking-wide text-sm text-primarymain md:w-[50%] mx-auto text-center">
                There are no courses available at the moment, but we encourage
                you to stay tuned for upcoming learning opportunities.
              </h3>
            </div>
          )}
        </div>
      </div>
    </CoursePageWrapper>
  );
};

export default page;
