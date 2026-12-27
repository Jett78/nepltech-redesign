"use client";
import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import S3UploadForm from "@/lib/s3-upload";
import ReactQuillEditor from "@/lib/react-quill";
import { blogService } from "@/services/blog-service";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";
import { MESSAGES } from "@/constants/messages";
import { useRouter } from "next/navigation";
import BreadCrumbs from "@/components/ui/bread-crumb";

const BlogsAdd = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    image: "",
    description: "",
  });
  const [errors, setErrors] = useState({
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
    setFormData((prev) => ({
      ...prev,
      image: urls[0],
    }));
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      ...errors,
    };
    if (!formData.title.trim()) {
      newErrors.title = "Blog title is required";
      toast.error("Blog title is required");
      valid = false;
    }
    if (!formData.description.replace(/<[^>]+>/g, "").trim()) {
      newErrors.description = "Blog description is required";
      toast.error("Blog description is required");
      valid = false;
    }
    if (!formData.image) {
      newErrors.image = "Blog Image is required";
      toast.error("Blog Image is required");
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      await blogService.createBlog(formData);
      toast.success(MESSAGES.BLOG.CREATE_SUCCESS);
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
      <BreadCrumbs path="blogs" page="Add" />
      <form
        onSubmit={handleSubmit}
        className="bg-white md:p-4 p-4 space-y-8 rounded-md mt-10"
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
            className="md:h-[30em] h-[15em] mb-20"
          />
        </div>
        <div className="space-y-3">
          <Label>Blog Image Cover</Label>
          <S3UploadForm
            id={"blog-image"}
            multiple={false}
            onUploadComplete={handleUploadBlogImage}
            isrequired={true}
          />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? (
            <div className="flex gap-2">
              <Loader className="animate-spin h-4 w-4" />
              Submitting
            </div>
          ) : (
            "Submit"
          )}
        </Button>{" "}
      </form>
    </div>
  );
};

export default BlogsAdd;
