import React from "react";
import CourseSlugBanner from "./course-slug-banner";
import Features from "./features";
import { Icon } from "@iconify/react";
import { courseService } from "@/services/course-service";
import TutorProfile from "./tutor";
import { CourseSyllabus } from "@/types/course";
import { notFound } from "next/navigation";
import CoursePageWrapper from "../CoursePageWrapper";

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const post = await courseService.fetchBySlug(slug);
  if (!post) return notFound();

  const {
    title,
    banner,
    duration,
    price,
    markedPrice,
    description,
    tutor,
    coursefeature,
    eligibility,
    syllabus,
    startDate,
  } = post;

  return (
    <CoursePageWrapper>
      <div>
        <CourseSlugBanner
          title={title}
          startDate={startDate}
          banner={banner}
          duration={duration}
          price={price}
          markedPrice={markedPrice}
        />

        <div className="max-w-7xl xl:mx-auto mx-4  my-10  grid sm:grid-cols-8 gap-8">
          <section className="sm:col-span-5 col-span-full space-y-8">
            <div className="space-y-4 bg-white rounded-md  p-4">
              <h3 className="font-semibold">Course Description</h3>
              <p
                className="text-sm font-medium text-black leading-6"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            </div>
            <div className="space-y-4 bg-white rounded-md p-4">
              <h3 className="font-semibold">Course Syllabus</h3>
              <div>
                {syllabus.map((item: CourseSyllabus, index: number) => (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row gap-6  border-b py-6"
                  >
                    <button className="px-3 shrink-0 py-1 w-fit h-fit text-white rounded-md bg-green-500 text-xs font-medium">
                      Chapter {index + 1}
                    </button>
                    <div>
                      <h3 className="font-semibold text-base">{item.topic}</h3>
                      <ul className="space-y-4 mt-4 ml-4">
                        {item?.chapter?.map((chapter: string, i: number) => (
                          <li
                            key={i}
                            className="text-sm font-medium flex items-center gap-2 "
                          >
                            <Icon
                              icon="solar:map-arrow-right-bold"
                              width="12"
                              height="12"
                              className="text-blue-500 shrink-0"
                            />
                            {chapter}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="sm:col-span-3 col-span-full w-full sticky z-5 top-20 flex flex-col    h-fit  space-y-8  ">
            {tutor && <TutorProfile tutor={tutor} />}
            <Features
              features={coursefeature}
              eligibility={eligibility}
              title={title}
              startDate={startDate}
            />
          </section>
        </div>
      </div>
    </CoursePageWrapper>
  );
};

export default page;
