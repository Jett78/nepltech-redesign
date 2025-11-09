import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { blogService } from "@/services/blog-service";
import { Blog } from "@/types/blogs";
import NoData from "../no-data";
import DashboardBlogCard from "@/app/components/cards/dashboard-cards/dashboard-blog-card";
import { MESSAGES } from "@/constants/messages";

const Page = async () => {
  let blogs: Blog[] = [];

  try {
    blogs = await blogService.fetchAllBlogs();
  } catch (error) {
    console.error(MESSAGES.BLOG.ERROR, error);
    blogs = [];
  }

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

      {blogs.length > 0 ? (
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
