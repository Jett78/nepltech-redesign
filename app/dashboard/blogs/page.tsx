import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Page = () => {
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-secondarymain text-base font-semibold">Blogs</h2>
        <Link href="/dashboard/blogs/add">
          <Button>
            <Icon icon="gridicons:add" width="22" height="22" />
            Add Blog
          </Button>
        </Link>
      </div>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Blog Card */}
        <div className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border bg-white">
          {/* Image */}
          <div className="relative overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1663524789641-ac21f6ee2301?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170"
              alt="Blog"
              width={1000}
              height={1000}
              className="w-full h-52 object-cover rounded-t-xl group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Blog Info */}
          <div className="p-4 ">
            <h3 className="font-semibold text-gray-900 text-base leading-tight line-clamp-2">
              How to Build a Scalable Frontend Architecture
            </h3>
          </div>

          <div className=" flex justify-end items-start p-3 gap-2">
            <Link href={`/dashboard/blogs/edit`}>
              <Icon
                icon="lucide:edit"
                width="20"
                height="20"
                className="text-blue-500 cursor-pointer"
              />{" "}
            </Link>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Icon
                  icon="ant-design:delete-outlined"
                  width="20"
                  height="20"
                  className="text-red-500 cursor-pointer"
                />
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently remove
                    the blog from your dashboard.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Continue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
