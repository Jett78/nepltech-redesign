"use client";
import { Button } from "@/components/ui/button";
import { CardGridSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { blogService } from "@/services/blog-service";
import { Blog } from "@/types/blogs";
import NoData from "../no-data";
import DashboardBlogCard from "@/components/cards/dashboard-cards/dashboard-blog-card";

const Page = () => {
  const { data: blogs = [], isLoading } = useQuery<Blog[]>({
    queryKey: ["blogs"],
    queryFn: () => blogService.fetchAllBlogs(),
  });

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

      {isLoading ? (
        <CardGridSkeleton />
      ) : blogs.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <DashboardBlogCard blog={blog} key={blog.id} />
          ))}
        </div>
      ) : (
        <div>
          <NoData />
        </div>
      )}
    </div>
  );
};

export default Page;
