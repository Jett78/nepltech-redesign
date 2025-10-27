import { Blog } from "@/types/blogs";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BlogsCard = ({ item }: { item: Blog }) => {
  return (
    <div className="flex flex-wrap sm:flex-nowrap gap-4 items-center p-4 bg-gradient-to-tr from-primarymain/5 to-secondarymain/5 hover:bg-white ease-in-out duration-300  rounded-md group">
      <Image
        src={item.image}
        alt="avatar"
        width={1000}
        height={1000}
        className="sm:w-52 w-full h-40 object-cover rounded-md  "
      />
      <div className="space-y-2">
        <p className="text-xs text-secondarymain">{item.date}</p>
        <h2 className="text-lg font-semibold text-black/80">{item.title}</h2>
        <p className="text-lighttext line-clamp-2 text-sm">
          {item.description}
        </p>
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
    </div>
  );
};

export default BlogsCard;
