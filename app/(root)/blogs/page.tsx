import Image from "next/image";
import React from "react";
import Cta from "../home/cta";
import BlogsCard from "@/app/components/cards/blogs-card";
import { Icon } from "@iconify/react";
import Link from "next/link";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "http://nepaltechinnov.com/"
  ),

  keywords: [
    "nepal tech",
    "nepaltech innov",
    "nepal tech innovations",
    "best",
    "leading IT Company",
    "best tech company",
    "It Company in Nepal",
    "best web development company",
  ],

  title: {
    default: `Trending Tech Blogs`,
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME}`,
  },
  description:
    "Read expert insights, tech updates, and digital marketing tips from Nepal Tech Innovations. Stay informed with the latest trends in web development, design, and technology.",
  openGraph: {
    description:
      "Read expert insights, tech updates, and digital marketing tips from Nepal Tech Innovations. Stay informed with the latest trends in web development, design, and technology.",
    title: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/blogs`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Logo",
      },
    ],
  },
  icons: {
    icon: "/logo/logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/blogs`,
  },
};

const page = () => {
  return (
    <main className=" lg:mt-32  mt-26">
      <section className="max-w-6xl xl:mx-auto mx-4">
        <div className="mt-16">
          {blogs.slice(0, 1).map((item, index) => (
            <div key={index} className="grid md:grid-cols-2 items-center gap-8">
              <div className="space-y-3">
                <p className="text-sm font-medium text-secondarymain">
                  {item.date}
                </p>
                <h2 className="sm:text-2xl text-xl font-semibold text-black/80">
                  {item.title}
                </h2>
                <p className="text-lighttext sm:text-base text-sm ">
                  {item.description}
                </p>
                <Link href={`/blogs/${item.slug}`}>
                  <button name="read-more" className="font-medium text-primarymain hover:text-secondarymain hover:scale-105 ease-in-out duration-200 underline flex cursor-pointer">
                    Read More
                    <span>
                      <Icon
                        icon="stash:arrow-up-duotone"
                        width="24"
                        height="24"
                        className="rotate-45"
                      />
                    </span>
                  </button>
                </Link>
              </div>
              <Image
                src={item.image}
                alt="avatar"
                width={1000}
                height={1000}
                className="w-full h-80 object-cover rounded-md"
              />
            </div>
          ))}
        </div>

        <div className="my-16">
          <h2 className="font-semibold text-xl ">Trending Blogs</h2>
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {blogs.map((item, index) => (
              <div key={index}>
                <BlogsCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </main>
  );
};

export default page;

const blogs = [
  {
    id: "2",
    title: "How to Build a Scalable Frontend Architecture",
    slug: "how-to-build-a-scalable-frontend-architecture",
    description:
      "Learn best practices for creating scalable and maintainable frontend systems using component-driven design and micro frontends.Learn best practices for creating scalable and maintainable frontend systems using component-driven design and micro frontends.Learn best practices for creating scalable and maintainable frontend systems using component-driven design and micro frontends.",
    date: "2025-08-10",
    image:
      "https://images.unsplash.com/photo-1663524789641-ac21f6ee2301?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
  {
    id: "3",
    title: "The Power of Design Systems in Modern UI Development",
    slug: "the-power-of-design-systems-in-modern-ui-development",
    description:
      "Discover how design systems can help teams build consistent, efficient, and beautiful user interfaces across large-scale projects.",
    date: "2025-07-22",
    image:
      "https://images.unsplash.com/photo-1584670508996-c3144057a8d0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
  },
  {
    id: "4",
    title: "Mastering Animations with Framer Motion in React",
    slug: "mastering-animations-with-framer-motion-in-react",
    description:
      "A hands-on guide to creating stunning motion effects in React applications using Framer Motion for smooth and intuitive user experiences.",
    date: "2025-06-30",
    image:
      "https://images.unsplash.com/photo-1651169610533-8f0cabeb04b7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
  {
    id: "5",
    title: "Optimizing Next.js for Performance and SEO",
    slug: "optimizing-nextjs-for-performance-and-seo",
    description:
      "Learn techniques to improve your Next.js application's loading speed, Core Web Vitals, and SEO visibility for better user engagement.",
    date: "2025-05-12",
    image:
      "https://images.unsplash.com/photo-1587491717198-815e18b0364c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
  },
];
