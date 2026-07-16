import Image from "next/image";
import React from "react";
import Cta from "../home/cta";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { Blog } from "@/types/blogs";
import { blogService } from "@/services/blog-service";
import { MESSAGES } from "@/constants/messages";
import NoData from "@/app/dashboard/no-data";
import BlogsCard from "@/components/cards/blogs-card";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL ?? "https://nepaltechinnov.com/",
  ),

  keywords: [
    "tech blogs Nepal",
    "web development articles",
    "digital marketing tips Nepal",
    "technology trends Nepal",
    "IT blog Nepal",
    "software development blog",
    "Nepal tech news",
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
    title: `Trending Tech Blogs | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SERVER_URL}/blogs`,
    site_name: `${process.env.NEXT_PUBLIC_APP_NAME}`,
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Nepal Tech Innovations Blogs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: `Trending Tech Blogs | ${process.env.NEXT_PUBLIC_APP_NAME}`,
    description:
      "Read expert insights, tech updates, and digital marketing tips from Nepal Tech Innovations.",
    images: ["/logo/logo.png"],
  },
  icons: {
    icon: "/logo/bgwhite-logo.png",
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/blogs`,
  },
};

const page = async () => {
  let blogs: Blog[] = [];

  try {
    blogs = await blogService.fetchAllBlogs();
  } catch (error) {
    console.error(MESSAGES.BLOG.ERROR, error);
    blogs = [];
  }

  return (
    <main className=" lg:mt-32  mt-26">
      <section className="max-w-7xl xl:mx-auto mx-4">
        {blogs.length > 0 ? (
          <div className="my-16">
            {blogs.slice(0, 1).map((item, index) => (
              <div
                key={index}
                className="grid md:grid-cols-2 items-center gap-8"
              >
                <div className="space-y-3">
                  <p className="text-sm font-medium text-secondarymain">
                    {item.date}
                  </p>
                  <Link href={`/blogs/${item.slug}`}>
                    <h2 className="sm:text-xl text-xl font-semibold text-black/80 line-clamp-2">
                      {item.title}
                    </h2>
                  </Link>
                  <p
                    className="text-lighttext font-medium md:text-base text-sm my-4 leading-[1.8] "
                    dangerouslySetInnerHTML={{
                      __html: item.description.slice(0, 350) + "....",
                    }}
                  />
                  <Link href={`/blogs/${item.slug}`}>
                    <button
                      name="read-more"
                      className="font-medium text-sm text-primarymain hover:text-secondarymain hover:scale-105 ease-in-out duration-200 underline flex cursor-pointer"
                    >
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
                <Link href={`/blogs/${item.slug}`}>
                  <Image
                    src={item.image}
                    alt="avatar"
                    width={1000}
                    height={1000}
                    priority
                    className="w-full h-80 object-cover rounded-md md:block hidden"
                  />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <NoData />
        )}

        {blogs.length >= 2 && (
          <div className="my-16">
            <h2 className="font-semibold text-xl ">Trending Blogs</h2>
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {blogs.slice(1).map((item, index) => (
                <div key={index}>
                  <BlogsCard item={item} />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
      <Cta />
    </main>
  );
};

export default page;
