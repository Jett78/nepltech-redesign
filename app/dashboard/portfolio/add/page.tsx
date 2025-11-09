"use client";
import React, { useState } from "react";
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
import BreadCrumbs from "@/app/components/ui/bread-crumb";
import { useRouter } from "next/navigation";
import { portfolioService } from "@/services/portfolio-service";
import toast from "react-hot-toast";
import { MESSAGES } from "@/constants/messages";
import { Loader } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";

const PortfolioAdd = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    imageUrl: "",
    projectCategory: "",
    projectLink: "",
  });
  const [errors, setErrors] = useState({
    title: "",
    imageUrl: "",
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

  const handleUploadPortfolioImage = (urls: string[]) => {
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

      await portfolioService.createPortfolio(formData);
      toast.success(MESSAGES.PORTFOLIO.CREATE_SUCCESS);
      router.push("/dashboard/portfolio");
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
      <BreadCrumbs path="portfolio" page="Add" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 space-y-8 border  border-primarymain/20 rounded-md mt-10"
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
              <SelectItem value="Web Development">Web Development</SelectItem>
              <SelectItem value="Digital Marketting">
                Digital Marketting
              </SelectItem>
              <SelectItem value="SEO">SEO</SelectItem>
              <SelectItem value="Graphic Design">Graphic Design</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-3">
          <Label>Cover Image</Label>
          <S3UploadForm
            id={"portfolio-image"}
            multiple={false}
            onUploadComplete={handleUploadPortfolioImage}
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

export default PortfolioAdd;
