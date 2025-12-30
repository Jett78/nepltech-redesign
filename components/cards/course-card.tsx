import Image from "next/image";
import React from "react";
import PrimaryButton from "../button/primary-button";

const CourseCard = () => {
  return (
    <div className="p-4 rounded-md border border-primarymain/20 space-y-3 shadow-sm">
      <Image
        src="https://images.unsplash.com/photo-1637606346315-d23ed32a6cfc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="course-card"
        width={800}
        height={800}
        className="rounded-md md:h-72 h-52"
      />

      <h3 className="text-lg font-semibold">
        Search Engine Optimization Training
      </h3>
      <div className="space-y-1">
        <h4 className="text-sm font-medium text-lighttext">
          Course Duration :{" "}
          <span className="text-blue-500 font-semibold">3 months</span>
        </h4>
        <h4 className="text-sm font-medium text-lighttext">
          Course Fee :{" "}
          <span className="text-green-500 font-semibold">
            Rs. 20,000 / per person
          </span>
        </h4>
      </div>

      <div className="space-y-2 my-4">
        {points.map((point, index) => (
          <div key={index} className="flex items-center ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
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

      <PrimaryButton title="View More" href={`/courses/slug`} />
    </div>
  );
};

export default CourseCard;

const points = [
  {
    title: "Introduction of Search and SEO",
  },
  {
    title: "SEO best practices and guidelines",
  },
  {
    title: "On-Page Best Practices",
  },
  {
    title: "Website Analysis",
  },
  {
    title: "Keyword Research and Competitive Analysis",
  },
];
