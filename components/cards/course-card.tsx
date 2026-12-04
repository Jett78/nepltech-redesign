import Image from "next/image";
import React from "react";
import PrimaryButton from "../button/primary-button";
import { Course } from "@/types/course";
import Link from "next/link";
import { Badge } from "../ui/badge";

const CourseCard = ({ course }: { course: Course }) => {
  return (
    <div className="p-4  rounded-md border border-primarymain/20 space-y-3 shadow-sm group">
      <Link href={`/courses/${course.slug}`} className="relative block">
        {" "}
        <Image
          src={course.image}
          alt="course-card"
          width={800}
          height={800}
          className="rounded-md md:h-72 h-52 object-cover group-hover:scale-95 transition-transform duration-300 w-full"
        />
        {Number(course.price || 0) > 0 &&
          Number(course.markedPrice || 0) > Number(course.price) && (
            <Badge className="absolute top-3 left-3 bg-green-500">
              {Math.round(
                ((Number(course.markedPrice) - Number(course.price)) /
                  Number(course.markedPrice)) *
                  100,
              )}
              % OFF
            </Badge>
          )}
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
          {(Number(course.price) > 0 || Number(course.markedPrice) > 0) && (
            <>
              Course Fee :{" "}
              {Number(course.price) > 0 ? (
                Number(course.markedPrice) > 0 ? (
                  // Both exist → show cut marked price + price
                  <>
                    <span className="line-through text-gray-400 mr-2">
                      Rs. {Number(course.markedPrice).toLocaleString()}
                    </span>
                    <span className="text-green-500 font-semibold">
                      Rs. {Number(course.price).toLocaleString()} / per person
                    </span>
                  </>
                ) : (
                  // Only price exists → show price
                  <span className="text-green-500 font-semibold">
                    Rs. {Number(course.price).toLocaleString()} / per person
                  </span>
                )
              ) : (
                // Price is 0 or empty → show markedPrice only
                <span className="text-green-500 font-semibold">
                  Rs. {Number(course.markedPrice).toLocaleString()} / per person
                </span>
              )}
            </>
          )}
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
      <div className="[&>a]:block">
        <PrimaryButton
          title="View More"
          href={`/courses/${course.slug}`}
          className="w-full"
        />
      </div>{" "}
    </div>
  );
};

export default CourseCard;
