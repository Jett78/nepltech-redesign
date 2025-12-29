import React from "react";
import CourseSlugBanner from "./course-slug-banner";
import Features from "./features";
import Tutor from "./tutor";
import { Icon } from "@iconify/react";

const page = () => {
  return (
    <div>
      <CourseSlugBanner />

      <div className="max-w-7xl xl:mx-auto mx-4 md:my-16 my-10  grid sm:grid-cols-8 gap-8">
        <section className="sm:col-span-5 col-span-full space-y-8">
          <div className="space-y-4 bg-white p-4">
            <h3 className="font-semibold">Course Description</h3>
            <p className="text-sm font-medium text-lighttext">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
              officia aliquam non ipsam. Explicabo, est quis sed quae similique
              repellat incidunt, officiis dolore, enim vero omnis dicta corporis
              cupiditate nisi.
            </p>
          </div>
          <div className="space-y-4 bg-white p-4">
            <h3 className="font-semibold">Course Syllabus</h3>
            <div>
              {syllabus.map((item, index) => (
                <div key={index} className="flex flex-wrap gap-6  border-b py-6">
                  <button className="px-3 py-1 h-fit text-white rounded-md bg-green-400 text-xs font-medium">
                    Chapter {index + 1}
                  </button>
                  <div>
                    <h3 className="font-semibold text-base">{item.title}</h3>
                    <ul className="space-y-4 mt-4 ml-4">
                      {item.chapters.map((chapter, i) => (
                        <li
                          key={i}
                          className="text-sm font-medium flex items-center gap-2 "
                        >
                          <Icon
                            icon="solar:map-arrow-right-bold"
                            width="12"
                            height="12"
                            className="text-blue-500"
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

        <section className="sm:col-span-3 col-span-full w-full sticky top-20 flex flex-col    h-fit  space-y-8  ">
          <Tutor />
          <Features />
        </section>
      </div>
    </div>
  );
};

export default page;

const syllabus = [
  {
    title: "Introduction to Search & SEO",
    chapters: [
      "What is Search Engine Optimization (SEO)?",
      "How Search Engines Work",
      "SEO Best Practices and Guidelines",
      "White Hat vs Black Hat SEO",
    ],
  },
  {
    title: "Keyword Research & Analysis",
    chapters: [
      "Understanding Search Intent",
      "Short-tail vs Long-tail Keywords",
      "Keyword Research Tools Overview",
      "Competitor Keyword Analysis",
    ],
  },
  {
    title: "On-Page SEO Optimization",
    chapters: [
      "Title Tags & Meta Descriptions",
      "Header Tags (H1–H6)",
      "URL Structure Optimization",
      "Internal Linking Strategy",
    ],
  },
  {
    title: "Technical SEO Basics",
    chapters: [
      "Website Crawling & Indexing",
      "XML Sitemaps",
      "Robots.txt File",
      "Page Speed Optimization",
    ],
  },
  {
    title: "Off-Page SEO & Link Building",
    chapters: [
      "What is Link Building?",
      "Types of Backlinks",
      "Guest Posting Strategy",
      "SEO Penalties & Recovery",
    ],
  },
];
