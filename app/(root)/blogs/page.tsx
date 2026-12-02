import Image from "next/image";
import React from "react";
import Cta from "../home/cta";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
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

const excerptOf = (html: string, length: number) => {
  const text = html.replace(/<[^>]*>/g, "").trim();
  return text.length > length ? `${text.slice(0, length).trim()}…` : text;
};

const page = async () => {
  let blogs: Blog[] = [];

  try {
    blogs = await blogService.fetchAllBlogs();
  } catch (error) {
    console.error(MESSAGES.BLOG.ERROR, error);
    blogs = [];
  }

  const featured = blogs[0];
  const rest = blogs.slice(1);

  return (
    <main className="lg:mt-32 mt-26">
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Page header */}
        <div className="pt-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
            <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
            Our Blogs
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-[#0B2E5C] sm:text-5xl">
            Trending Tech <span className="text-primarymain">Blogs</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-lighttext">
            Expert insights, tech updates and digital marketing tips from the
            Nepal Tech team — practical reads for businesses growing online.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="my-16">
            <NoData />
          </div>
        ) : (
          <>
            {/* Featured post */}
            {featured && (
              <Link
                href={`/blogs/${featured.slug}`}
                className="group mt-14 grid overflow-hidden rounded-3xl border border-zinc-200 bg-white transition-colors duration-300 hover:border-secondarymain/50 md:grid-cols-2"
              >
                <figure className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[22rem]">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </figure>
                <div className="flex flex-col justify-center p-6 sm:p-10">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primarymain px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    Featured
                  </span>
                  {featured.date && (
                    <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-secondarymain">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {featured.date}
                    </p>
                  )}
                  <h2 className="mt-3 line-clamp-3 text-2xl font-extrabold leading-snug text-[#0B2E5C] transition-colors group-hover:text-secondarymain sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 leading-relaxed text-lighttext">
                    {excerptOf(featured.description, 240)}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primarymain">
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            )}

            {/* All posts */}
            {rest.length > 0 && (
              <div className="my-16">
                <h2 className="text-3xl font-extrabold text-[#0B2E5C] sm:text-4xl">
                  Latest <span className="text-primarymain">Articles</span>
                </h2>
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((item, index) => (
                    <BlogsCard key={index} item={item} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
      <Cta />
    </main>
  );
};

export default page;
