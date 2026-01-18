import Image from "next/image";
import React from "react";
import PrimaryButton from "../button/primary-button";
import { Course } from "@/types/course";
import Link from "next/link";

const CourseCard = ({ course }: { course: Course }) => {
  return (
    <div className="p-4 rounded-md border border-primarymain/20 space-y-3 shadow-sm group">
      <Link href={`/courses/${course.slug}`}>
        {" "}
        <Image
          src={course.image}
          alt="course-card"
          width={800}
          height={800}
          className="rounded-md md:h-72 h-52 object-cover group-hover:scale-95 transition-transform duration-300 w-full"
        />
      </Link>
      <Link href={`/courses/${course.slug}`}>
        <h3 className="text-lg font-semibold hover:underline">
          {course.title}
        </h3>
      </Link>
      <div className="space-y-1">
        <h4 className="text-sm font-medium text-lighttext">
          Course Duration :{" "}
          <span className="text-blue-500 font-semibold">{course.duration}</span>
        </h4>
        <h4 className="text-sm font-medium text-lighttext">
          Course Fee :{" "}
          <span className="text-green-500 font-semibold">
            Rs. {course.price.toLocaleString()} / per person
          </span>
        </h4>
      </div>
      <div className="space-y-2 my-4">
        {course.coursefeature.slice(0, 4).map((point, index) => (
          <div key={index} className="flex items-start ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="shrink-0"
            >
              <path
                fill="#5796ec"
                d="M12 7a5 5 0 1 1-4.995 5.217L7 12l.005-.217A5 5 0 0 1 12 7"
              />
            </svg>
            <p className="text-sm font-medium">{point.title}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <PrimaryButton title="View More" href={`/courses/${course.slug}`} />
      </div>{" "}
    </div>
  );
};

export default CourseCard;
