"use client";
import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { useRouter } from "next/navigation";
import { demoSiteService } from "@/services/demo-site-service";
import toast from "react-hot-toast";
import { MESSAGES } from "@/constants/messages";
import { Loader } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";

const DemoSiteAdd = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    imageUrl: "",
    description: "",
    category: "",
    projectCategory: "",
    projectLink: "",
  });
  const [errors, setErrors] = useState({
    title: "",
    imageUrl: "",
    description: "",
    category: "",
    projectCategory: "",
    projectLink: "",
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

  const handleUploadDemoSiteImage = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      imageUrl: urls[0],
    }));
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      ...errors,
    };
    if (!formData.title.trim()) {
      newErrors.title = "Project title is required";
      toast.error("Project title is required");
      valid = false;
    }
    if (!formData.imageUrl) {
      newErrors.imageUrl = "Project Image is required";
      toast.error("Project Image is required");
      valid = false;
    }
    if (!formData.projectCategory) {
      newErrors.projectCategory = "Project Category is required";
      toast.error("Project Category is required");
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

      await demoSiteService.createDemoSite(formData);
      toast.success(MESSAGES.DEMO_SITES.CREATE_SUCCESS);
      queryClient.invalidateQueries();
      router.push("/dashboard/demo-sites");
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
      <BreadCrumbs path="demo-sites" page="Add" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 space-y-8 border  border-zinc-200 rounded-md mt-10"
      >
        <section className="grid md:grid-cols-2 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Project Name</Label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Nepal Tech Innovation"
            />
          </div>

          <div className="space-y-3">
            <Label>Project Link (Optional)</Label>
            <Input
              value={formData.projectLink}
              onChange={handleChange}
              name="projectLink"
              placeholder="https://nepaltech.netlify.app"
            />
          </div>
        </section>
        <section className="grid md:grid-cols-2 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Category</Label>
            <Input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="ecommerce"
            />
          </div>
          <div className="space-y-3">
            <Label>Project Type</Label>
            <Select
              onValueChange={(value) =>
                setFormData((prev) => ({
                  ...prev,
                  projectCategory: value,
                }))
              }
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue
                  placeholder="Project Type"
                  defaultValue={formData.projectCategory}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="web-development">Web Development</SelectItem>
                <SelectItem value="digital-marketing">
                  Digital marketing
                </SelectItem>
                <SelectItem value="seo">SEO</SelectItem>
                <SelectItem value="graphic-design">Graphic Design</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </section>
        <div className="space-y-3">
          <Label>Description</Label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Brief description of the demo site"
            rows={4}
            className="flex w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
        <div className="space-y-3">
          <Label>Cover Image (375 * 290)</Label>
          <S3UploadForm
            id={"demo-site-image"}
            multiple={false}
            onUploadComplete={handleUploadDemoSiteImage}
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

export default DemoSiteAdd;
