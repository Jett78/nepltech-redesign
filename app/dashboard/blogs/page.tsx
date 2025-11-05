import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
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
import { blogService } from "@/services/blog-service";
import toast from "react-hot-toast";
import { Blog } from "@/types/blogs";

const Page = async () => {
  const blogs: Blog[] = await blogService.fetchAllBlogs();

  const handleDelete = async (id: string) => {
    try {
      await blogService.deleteBlog(id);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  };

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
          {blogs.map((blog, index) => (
            <div
              key={index}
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
                <h3 className="font-semibold text-gray-900 text-base leading-tight line-clamp-2">
                  {blog.title}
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
                      <AlertDialogTitle>
                        Are you absolutely sure?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently
                        remove the blog from your dashboard.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(blog.id)}>
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>Not Found</div>
      )}
    </div>
  );
};

export default Page;
