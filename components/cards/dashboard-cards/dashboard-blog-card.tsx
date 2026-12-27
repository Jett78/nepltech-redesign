"use client";
import { Icon } from "@iconify/react";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import React from "react";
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
import { blogService } from "@/services/blog-service";
import toast from "react-hot-toast";
import { Blog } from "@/types/blogs";
import { useRouter } from "next/navigation";
import { MESSAGES } from "@/constants/messages";
import { Badge } from "@/components/ui/badge";

const DashboardBlogCard = ({ blog }: { blog: Blog }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const handleDelete = async () => {
    try {
      await blogService.deleteBlog(blog?.id || "randomUUid");
      toast.success(MESSAGES.BLOG.DELETE_SUCCESS);
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  };
  return (
    <div>
      <div
        key={blog.id}
        className="relative group overflow-hidden rounded-md hover:shadow-sm transition-all duration-300 border  bg-white"
      >
        {/* Image */}
        <div className="relative overflow-hidden">
          <Image
            src={blog.image}
            alt="Blog"
            width={1000}
            height={1000}
            className="w-full h-52 object-cover rounded-t-md group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Blog Info */}
        <div className="p-4 ">
          <h3 className="font-semibold text-gray-900  text-sm tracking-wide leading-[1.6] line-clamp-2">
            {blog.title}
          </h3>
        </div>

        <div className="w-full flex justify-between items-start p-3 gap-2">
          <Badge
            className={`${
              blog.isActive ? "bg-green-500" : "bg-red-500"
            } text-white rounded-md`}
          >
            {blog.isActive ? "Active" : "Inactive"}
          </Badge>{" "}
          <div className="flex gap-2">
            <Link href={`/dashboard/blogs/edit/${blog.slug}`}>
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
                  <AlertDialogAction onClick={handleDelete}>
                    Continue
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardBlogCard;
