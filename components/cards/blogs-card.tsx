import { Blog } from "@/types/blogs";
import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const excerptOf = (html: string, length: number) => {
  const text = html.replace(/<[^>]*>/g, "").trim();
  return text.length > length ? `${text.slice(0, length).trim()}…` : text;
};

const BlogsCard = ({ item }: { item: Blog }) => {
  return (
    <Link
      href={`/blogs/${item.slug}`}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-300 hover:border-secondarymain/50"
    >
      <figure className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </figure>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {item.date && (
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-secondarymain">
            <CalendarDays className="h-3.5 w-3.5" />
            {item.date}
          </p>
        )}
        <h3 className="mt-2.5 line-clamp-2 text-base font-semibold leading-snug text-black transition-colors group-hover:text-secondarymain">
          {item.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-lighttext">
          {excerptOf(item.description, 180)}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-secondarymain/80">
          Read More
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
};

export default BlogsCard;
