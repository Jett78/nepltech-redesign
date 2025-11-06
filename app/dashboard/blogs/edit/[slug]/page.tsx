"use client";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ReactQuillEditor from "@/lib/react-quill";
import { useParams, useRouter } from "next/navigation";
import { blogService } from "@/services/blog-service";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";
import { Loader } from "lucide-react";
import toast from "react-hot-toast";
import { MESSAGES } from "@/constants/messages";
import BreadCrumbs from "@/app/components/ui/bread-crumb";

const BlogsUpdate = () => {
  const params = useParams();
  const slug = params.slug as string;
  const router = useRouter();
  const [blogImage, setBlogImage] = useState("");
  const [image, setImage] = useState("");

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    image: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUploadBlogImage = (urls: string[]) => {
    setImage(urls[0]);
  };

  useEffect(() => {
    const fetchBlog = async () => {
      const res = await blogService.fetchBySlug(slug);

      const blogData = res.blog;

      setFormData({
        id: blogData.id || "",
        title: blogData.title || "",
        description: blogData.description || "",
        image: (blogData.image && setBlogImage(blogData.image)) || "",
      });
    };

    fetchBlog();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      // if (!formData.title || !formData.description || !formData.image) {
      //   toast.error("Please fill all required fields");
      //   return;
      // }

      await blogService.updateBlog(formData);
      toast.success(MESSAGES.BLOG.UPDATE_SUCCESS);
      router.push("/dashboard/blogs");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BreadCrumbs path="blogs" page="Edit" />

      <form
        onSubmit={handleSubmit}
        className="bg-white md:p-6 p-4 space-y-8 border  border-primarymain/20 rounded-md mt-10"
      >
        <div className="space-y-3">
          <Label>Blog Title</Label>
          <Input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Top Tech Company in Nepal"
          />
        </div>
        <div className="space-y-3">
          <Label>Blog Description</Label>
          <ReactQuillEditor
            value={formData.description}
            onChange={handleChange}
            name="description"
            className="md:h-[30em] h-[15em] md:mb-20 mb-26"
          />
        </div>

        <div className="space-y-3">
          <Label>Blog Image Cover</Label>
          <S3UploadForm
            id={"blog-image"}
            multiple={false}
            onUploadComplete={handleUploadBlogImage}
          />

          <figure>
            {blogImage && (
              <Image
                src={blogImage}
                alt="blog-image"
                width={500}
                height={500}
                className="h-[20em] w-full object-contain"
              />
            )}
          </figure>
        </div>

        <Button disabled={loading}>
          {loading ? (
            <div className="flex gap-2">
              <Loader className="animate-spin h-4 w-4" />
              Updating
            </div>
          ) : (
            "Update"
          )}
        </Button>
      </form>
    </div>
  );
};

export default BlogsUpdate;
