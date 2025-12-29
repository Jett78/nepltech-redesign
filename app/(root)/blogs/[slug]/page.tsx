import Image from "next/image";
import React from "react";
import SocialShare from "../social-share";
import { blogService } from "@/services/blog-service";
import moment from "moment";

export async function generateStaticParams() {
  try {
    const posts = await blogService.fetchAllBlogs();

    if (!Array.isArray(posts)) {
      console.error("Expected an array of posts, got:", posts);
      return [];
    }

    return posts.map((post) => ({
      slug: String(post.slug),
    }));
  } catch (error) {
    console.error("Error fetching static params:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;
    const post = await blogService.fetchBySlug(slug);

    if (!post) {
      return {
        title: "Post not found",
        description: "The requested blog post could not be found.",
      };
    }

    return {
      title: post.title,
      description: post.description,
      openGraph: {
        title: post.title,
        description: post.description,
        images: [
          {
            url: `${post.image}`,
            width: 1200,
            height: 630,
            alt: post.title,
          },
        ],
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
  }
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  try {
    const { slug } = await params;
    const post = await blogService.fetchBySlug(slug);

    const { title, description, image, createdAt } = post;

    return (
      <div>
        <Image
          src={image}
          alt="avatar"
          width={1000}
          height={1000}
          priority
          className="w-full lg:h-[60vh] md:h-[50vh] h-[40vh] object-cover "
        />

        <article className="bg-white mb-20 md:-mt-40 -mt-20 space-y-4 relative max-w-sm lg:max-w-4xl md:max-w-2xl sm:max-w-lg shadow-sm border mx-auto lg:px-20 md:px-16 px-4 sm:py-10 py-8">
          <h2 className="text-center md:text-2xl sm:text-xl text-lg font-semibold leading-[1.6] tracking-wide">
            {title}
          </h2>
          <div className="flex flex-wrap gap-y-4 justify-between items-center border-b py-4">
            <div className="flex items-center gap-2 text-sm text-zinc-500">
              <span>5 min read</span>
              <span>•</span>
              <span> {moment(createdAt).format("MMM Do YYYY")}</span>
            </div>

            <SocialShare slug={slug} title={title} />
          </div>
          <Image
            src={image}
            alt="avatar"
            width={1000}
            height={1000}
            className=" h-[50vh] w-full mx-auto my-8 object-cover rounded-md "
          />
          <p
            className=" leading-[1.6]  text-sm tracking-wide font-medium"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          <footer className="mt-16 flex items-center justify-between border-t border-zinc-200 pt-8">
            <p className="text-sm text-zinc-500">
              Written by{" "}
              <span className="font-medium text-zinc-700">Admin</span>
            </p>

            <SocialShare slug={slug} title={title} />
          </footer>
        </article>
      </div>
    );
  } catch (error) {
    console.error("Error loading blog post:", error);
    return (
      <div className="text-center py-20 text-red-500 font-medium">
        Something went wrong while loading this blog post.
      </div>
    );
  }
};

export default page;
