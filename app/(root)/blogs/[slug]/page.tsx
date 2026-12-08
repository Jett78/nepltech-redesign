import Image from "next/image";
import React from "react";
import SocialShare from "../social-share";
import { blogService } from "@/services/blog-service";
import moment from "moment";
import BackButton from "@/components/button/back-button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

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

    if (!post || typeof post !== "object" || !post.title) {
      return {
        title: "Post not found",
        description: "The requested blog post could not be found.",
      };
    }

    return {
      title: String(post.title),
      description: post.description ? String(post.description) : undefined,
      keywords: [
        post.title,
        "Nepal Tech Innovations",
        "best IT company in Nepal",
        "IT company Nepal",
        "tech blog Nepal",
        "web development Nepal",
      ],
      openGraph: {
        title: post.title,
        description: post.description,
        type: "article",
        url: `${process.env.NEXT_PUBLIC_SERVER_URL}/blogs/${slug}`,
        ...(post.image
          ? {
              images: [
                {
                  url: `${post.image}`,
                  width: 1200,
                  height: 630,
                  alt: post.title,
                },
              ],
            }
          : {}),
      },
      twitter: {
        card: "summary_large_image" as const,
        title: post.title,
        description: post.description,
        ...(post.image ? { images: [post.image] } : {}),
      },
      alternates: {
        canonical: `${process.env.NEXT_PUBLIC_SERVER_URL}/blogs/${slug}`,
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Post not found",
      description: "The requested blog post could not be found.",
    };
  }
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  try {
    const { slug } = await params;
    const post = await blogService.fetchBySlug(slug);

    if (!post || typeof post !== "object" || !post.title) {
      throw new Error(`Blog not found: ${slug}`);
    }

    const title = String(post.title);
    const description = post.description ? String(post.description) : "";
    const image = post.image ? String(post.image) : "";
    const createdAt = post.createdAt;

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      description: description,
      image: image,
      url: `${process.env.NEXT_PUBLIC_SERVER_URL}/blogs/${slug}`,
      datePublished: createdAt,
      dateModified: createdAt,
      author: {
        "@type": "Organization",
        name: "Nepal Tech Innovations",
        url: process.env.NEXT_PUBLIC_SERVER_URL || "https://nepaltechinnov.com",
      },
      publisher: {
        "@type": "Organization",
        name: "Nepal Tech Innovations",
        logo: {
          "@type": "ImageObject",
          url: `${process.env.NEXT_PUBLIC_SERVER_URL || "https://nepaltechinnov.com"}/logo/logo.png`,
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${process.env.NEXT_PUBLIC_SERVER_URL}/blogs/${slug}`,
      },
    };

    return (
      <main className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <article className="relative mx-auto max-w-3xl px-4 pb-20 pt-36 md:pt-40">
          <BackButton />

          {/* Article header */}
          <header className="mt-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondarymain/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondarymain">
              <span className="h-1.5 w-1.5 rounded-full bg-primarymain" />
              Nepal Tech Blog
            </span>
            <h1 className="mt-5 text-2xl font-extrabold leading-[1.15] tracking-tight text-gray-800 sm:text-3xl lg:text-[2.5rem]">
              {title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200 py-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo/logo.png"
                  alt="Nepal Tech Innovations"
                  width={100}
                  height={100}
                  loading="lazy"
                  className="h-10 w-10 rounded-full border border-zinc-200 bg-white object-contain p-1"
                />
                <div>
                  <p className="text-sm font-bold leading-tight text-gray-800">
                    Admin
                  </p>
                  <p className="text-xs text-zinc-500">
                    {moment(createdAt).isValid()
                      ? moment(createdAt).format("MMMM Do, YYYY")
                      : "Nepal Tech Innovations"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-1 hidden text-xs font-semibold uppercase tracking-wide text-zinc-400 sm:block">
                  Share
                </span>
                <SocialShare slug={slug} title={title} />
              </div>
            </div>
          </header>

          {/* Hero image */}
          <figure className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl bg-zinc-100">
            {image ? (
              <Image
                src={image}
                alt={title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">
                No image available
              </div>
            )}
          </figure>

          {/* Article body — Geist throughout, brand-styled raw HTML */}
          <div
            className="article-body mt-10 text-base leading-[1.9] text-zinc-600 [&_a]:font-semibold [&_a]:text-secondarymain [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-primarymain [&_blockquote]:bg-[#FDF3F4] [&_blockquote]:px-5 [&_blockquote]:py-3 [&_blockquote]:italic [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:leading-snug [&_h2]:text-gray-800 [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-gray-800 [&_h4]:mb-2 [&_h4]:mt-6 [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-gray-800 [&_img]:my-6 [&_img]:w-full [&_img]:rounded-2xl [&_li]:mb-1.5 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-5 [&_strong]:font-bold [&_strong]:text-gray-800 [&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          {/* Footer: author + share */}
          <footer className="mt-14 rounded-3xl border border-zinc-200 bg-[#F4F8FE] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                  Written by
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Image
                    src="/logo/logo.png"
                    alt="Nepal Tech Innovations"
                    width={100}
                    height={100}
                    loading="lazy"
                    className="h-12 w-12 rounded-full border border-zinc-200 bg-white object-contain p-1"
                  />
                  <div>
                    <p className="font-bold text-gray-800">Admin</p>
                    <p className="text-xs text-zinc-500">Content Creator</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 sm:text-right">
                  Share this post
                </p>
                <div className="mt-3 flex gap-2">
                  <SocialShare slug={slug} title={title} />
                </div>
              </div>
            </div>
          </footer>

          <div className="mt-12 text-center">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full bg-secondarymain px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B2E5C]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all blogs
            </Link>
          </div>
        </article>
      </main>
    );

  } catch (error) {
    console.error("Error loading blog post:", error);
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md mx-auto px-4">
          <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            Something went wrong
          </h2>
          <p className="text-slate-600">
            We could not load this blog post. Please try again later.
          </p>
          <Link
            href="/blogs"
            className="inline-block mt-4 px-6 py-2 bg-secondarymain text-white rounded-full font-semibold hover:bg-[#0B2E5C] transition-colors"
          >
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }
};

export default page;
