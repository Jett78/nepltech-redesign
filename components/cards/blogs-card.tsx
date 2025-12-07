import { Blog } from "@/types/blogs";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BlogsCard = ({ item }: { item: Blog }) => {
  return (
    <div className="relative group cursor-pointer">
      <figure className="overflow-hidden rounded-md">
        <Image
          src={item.image}
          alt="avatar"
          width={1000}
          height={1000}
          loading="lazy"
          className="md:h-80 h-60 object-cover   brightness-50 group-hover:brightness-75 group-hover:scale-110 ease-in-out duration-300 w-full"
        />
      </figure>
      <div className="space-y-2 w-[90%] absolute left-4 top-4 flex flex-col justify-between md:h-72 h-52">
        <div className="space-y-4">
          <p className="sm:text-sm text-xs font-medium text-white ">
            {item.date}
          </p>
          <h2 className=" font-semibold text-white group-hover:underline sm:text-lg text-sm line-clamp-2">
            {item.title}
          </h2>
        </div>

        <Link href={`/blogs/${item.slug}`}>
          <button
            name="read-more"
            className="text-white font-medium sm:text-sm text-xs  hover:scale-105 ease-in-out duration-200  flex items-center gap-2 cursor-pointer"
          >
            <span className="p-1 text-black rounded-full bg-white  ">
              <Icon
                icon="stash:arrow-up-duotone"
                width="14"
                height="14"
                className="rotate-45 group-hover:rotate-90 ease-in-out  duration-300"
              />
            </span>
            Read More
          </button>
        </Link>
      </div>
    </div>
  );
};

export default BlogsCard;
