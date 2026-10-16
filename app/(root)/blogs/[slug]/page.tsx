import Image from "next/image";
import React from "react";
import SocialShare from "../social-share";
import { blogService } from "@/services/blog-service";
import moment from "moment";
import BackButton from "@/components/button/back-button";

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
      <main className="min-h-screen ">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <article className="relative md:mt-32  mx-auto max-w-6xl   pb-20">
          {/* Content Card */}
          <div className="bg-white rounded-lg pt-20 md:pt-0  overflow-hidden backdrop-blur-sm border border-slate-100/50">
            <div className="px-4 sm:px-8 lg:px-12 md:pt-12 p-6 pb-8 border-b border-slate-100/50">
              <BackButton />
              <h1 className="text-2xl  lg:text-3xl font-serif font-bold text-slate-900 md:mb-6 mb-2 leading-tight tracking-tight">
                {title}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4">
                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-slate-400 rounded-full" />
                    <span className="font-medium">5 min read</span>
                  </span>
                  <span className="text-slate-300">•</span>
                  {moment(createdAt).isValid() && (
                    <time className="font-medium">
                      {moment(createdAt).format("MMMM Do, YYYY")}
                    </time>
                  )}
                </div>

                <div className="flex items-center gap-2 px-2 py-1 bg-slate-50 rounded-full border w-fit border-slate-200">
                  <Image
                    src="/logo/logo.png"
                    alt="admin"
                    width={1000}
                    height={500}
                    loading="lazy"
                    className="rounded-full h-8 w-8 object-contain p-1 bg-white shadow-sm border"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Admin
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mx-6 sm:mx-8 lg:mx-12 md:my-10 my-4 rounded-lg overflow-hidden shadow-md">
              {image ? (
                <Image
                  src={image}
                  alt={title}
                  width={1000}
                  height={500}
                  priority
                  className="w-full lg:h-[30em] md:h-[20em] h-[15em] object-cover rounded-lg"
                />
              ) : (
                <div className="w-full lg:h-[30em] md:h-[20em] h-[15em] bg-slate-100 flex items-center justify-center text-slate-400 text-sm rounded-lg">
                  No image available
                </div>
              )}
            </div>

            {/* Content Body */}
            <div className="md:p-8 p-4 ">
              <div className="prose prose-lg max-w-none">
                <div
                  className="text-slate-700 leading-relaxed space-y-6  sm:text-base text-sm font-light"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              </div>

              {/* Content Divider */}
              <div className="my-12 flex items-center gap-4">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
                <div className="text-slate-400">•</div>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
              </div>

              {/* Footer Section */}
              <footer className="bg-gradient-to-r from-slate-50 to-blue-50/30 rounded-lg p-4 lg:p-8 border border-slate-100/50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  {/* Author Info */}
                  <div className="space-y-2">
                    <p className="text-sm text-slate-500 font-medium">
                      WRITTEN BY
                    </p>
                    <div className="flex items-center gap-3">
                      <Image
                        src="/logo/logo.png"
                        alt="admin"
                        width={1000}
                        height={500}
                        loading="lazy"
                        className="rounded-full h-12 w-12 object-contain p-1 bg-white shadow-sm border"
                      />
                      <div>
                        <p className="font-semibold text-slate-900">Admin</p>
                        <p className="text-xs text-slate-500">
                          Content Creator
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Share Section */}
                  <div className="flex flex-col items-start sm:items-end gap-2">
                    <p className="text-sm text-slate-500 font-medium">
                      SHARE THIS POST
                    </p>
                    <div className="flex gap-2">
                      <SocialShare slug={slug} title={title} />
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </div>

          {/* Navigation Hints */}
          <div className="mt-16 pt-8 border-t border-slate-200/50">
            <p className="text-center text-sm text-slate-500">
              Thank you for reading. Stay curious and keep exploring.
            </p>
          </div>
        </article>

        <style>{`
          :root {
            --font-serif: Georgia, 'Times New Roman', serif;
            --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
          }

      
          .prose p {
            font-weight: 400;
            letter-spacing: 0.025em;
          }
          .prose li {
            font-weight: 400;
            letter-spacing: 0.025em;
          }
          .prose {
            font-size: 1.110rem;
          }

       

          .prose h2 {
            font-family: var(--font-serif);
            font-size: 2rem;
            font-weight: 700;
            margin-top: 1.3em;
            margin-bottom: 0.4em;
            letter-spacing: -0.01em;
            color: #111827;
          }

           .prose h3 {
            font-family: var(--font-serif);
            font-size: 1.5rem;
            font-weight: 700;
            margin-top: 1em;
            margin-bottom: 0.2em;
            letter-spacing: -0.01em;
            color: #1f2937;
          }

           .prose h4 {
            font-family: var(--font-serif);
            font-size: 1.25rem;
            font-weight: 600;
            margin-top: 1em;
            margin-bottom: 0.2em;
            color: #374151;
          }

          .prose h5 {
            font-family: var(--font-serif);
            font-size: 1.125rem;
            font-weight: 600;
            margin-top: 0.8em;
            margin-bottom: 0.1em;
            color: #4b5563;
          }

            .prose h6 {
            font-family: var(--font-serif);
            font-size: 1rem;
            font-weight: 600;
            margin-top: 0.6em;
            margin-bottom: 0.2em;
            color: #6b7280;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          @media (max-width: 640px) {
  .prose h2 {
    font-size: 1.4rem;
  }

  .prose h3 {
    font-size: 1.2rem;
  }

  .prose h4 {
    font-size: 1.05rem;
  }

  .prose h5 {
    font-size: 0.95rem;
  }

  .prose h6 {
    font-size: 0.75rem;
  }
}
         

          /* Custom text selection */
          ::selection {
            background-color: rgba(59, 130, 246, 0.3);
            color: inherit;
          }
        `}</style>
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
          <a
            href="/blogs"
            className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Blog
          </a>
        </div>
      </main>
    );
  }
};

export default page;
