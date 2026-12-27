"use client";
import React, { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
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
import BreadCrumbs from "@/components/ui/bread-crumb";
import { Switch } from "@/components/ui/switch";

const BlogsUpdate = () => {
  const params = useParams();
  const slug = params.slug as string;
  const router = useRouter();
  const queryClient = useQueryClient();
  const [blogImage, setBlogImage] = useState("");

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    image: "",
    description: "",
    isActive: true,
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
    setFormData((prev) => ({
      ...prev,
      image: urls[0],
    }));
  };

  useEffect(() => {
    const fetchBlog = async () => {
      const blogData = await blogService.fetchBySlug(slug);

      setFormData({
        id: blogData.id || "",
        title: blogData.title || "",
        description: blogData.description || "",
        image: blogData.image || "",
        isActive: blogData.isActive || "",
      });

      setBlogImage(blogData.image || "");
    };

    fetchBlog();
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await blogService.updateBlog(formData);
      toast.success(MESSAGES.BLOG.UPDATE_SUCCESS);
      queryClient.invalidateQueries();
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
        className="bg-white md:p-4 p-4 space-y-8 border  border-zinc-200 rounded-md mt-10"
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

        <div className="space-y-3 flex flex-col ">
          <Label>Status</Label>
          <div className="w-fit flex items-center gap-4 border rounded-lg p-2 bg-gray-50">
            <span
              className={`font-medium text-sm ${
                formData.isActive ? "text-green-600" : "text-red-500"
              }`}
            >
              {formData.isActive ? "Active" : "Inactive"}
            </span>
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({
                  ...prev,
                  isActive: checked,
                }))
              }
            />
          </div>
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
