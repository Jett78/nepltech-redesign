import { IconCloud } from "@/components/ui/icon-cloud";
import React from "react";

const slugs = [
  "typescript",
  "javascript",
  "dart",
  "java",
  "react",
  "flutter",
  "android",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
  "testinglibrary",
  "jest",
  "cypress",
  "docker",
  "git",
  "jira",
  "github",
  "gitlab",
  "visualstudiocode",
  "androidstudio",
  "sonarqube",
  "figma",
];
const TechStack = () => {
  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`
  );
  return (
    <main className="max-w-7xl xl:mx-auto mx-4">
      <section className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold">
            We Use Latest{" "}
            <span className="text-gradient italic font-serif">Tech Stack </span>{" "}
            for Your Business..
          </h2>
          <p className="font-medium text-lighttext mt-2">
            We use the latest technology stack to develop custom, scalable
            solutions that meet your unique needs. Our adaptability to evolving
            trends ensures we consistently deliver exceptional results for your
            business.
          </p>
        </div>

        <div className="">
          <IconCloud images={images} />
        </div>
      </section>
    </main>
  );
};

export default TechStack;
