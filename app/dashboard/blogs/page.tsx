import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";

import Link from "next/link";
import Image from "next/image";

const page = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-black text-base font-semibold">Blogs</h2>
        <Link href="/dashboard/brands/add">
          <Button>
            <Icon icon="gridicons:add" width="24" height="24" />
            Add Blogs
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 md:gap-8 gap-4">
        <div className="relative group cursor-pointer">
          <figure className="overflow-hidden rounded-md">
            <Image
              src="https://images.unsplash.com/photo-1663524789641-ac21f6ee2301?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
              alt="avatar"
              width={1000}
              height={1000}
              className="md:h-80 h-60 object-cover   brightness-50 group-hover:brightness-75 group-hover:scale-110 ease-in-out duration-300 w-full"
            />
          </figure>
          <div className="space-y-2 w-[90%] absolute left-4 top-4 flex flex-col justify-between md:h-72 h-52">
            <div className="space-y-4">
              <p className="sm:text-sm text-xs font-medium text-white ">
                22025-7-8
              </p>
              <h2 className=" font-semibold text-white group-hover:underline sm:text-lg text-sm">
                {" "}
                How to Build a Scalable Frontend Architecture
              </h2>
            </div>

            <Link href={`/blogs/`}>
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
      </div>
    </div>
  );
};

export default page;
