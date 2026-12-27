"use client";
import React, { useEffect, useState } from "react";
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
import toast from "react-hot-toast";
import { portfolioService } from "@/services/portfolio-service";
import { useParams, useRouter } from "next/navigation";
import { Loader } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";
import { MESSAGES } from "@/constants/messages";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { Switch } from "@/components/ui/switch";

const PortfolioEdit = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [portfolioImage, setPortfolioImage] = useState("");

  const [formData, setFormData] = useState({
    id: "",
    title: "",
    imageUrl: "",
    order: "",
    projectCategory: "",
    projectLink: "",
    isPublished: true,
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
      [name]: name === "order" ? Number(value) : value,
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
    if (!formData.imageUrl && !portfolioImage) {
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

  useEffect(() => {
    const fetchPortfolio = async () => {
      const res = await portfolioService.fetchById(id);

      const portfolioData = res.portfolio;

      setFormData({
        id: portfolioData.id || "",
        title: portfolioData.title || "",
        order: portfolioData.order || "",
        projectCategory: portfolioData.projectCategory || "",
        projectLink: portfolioData.projectLink || "",
        imageUrl: portfolioData.imageUrl || "",
        isPublished:
          typeof portfolioData.isPublished === "boolean"
            ? portfolioData.isPublished
            : true,
      });
      setPortfolioImage(portfolioData.imageUrl || "");
    };

    fetchPortfolio();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      await portfolioService.updatePortfolio(formData);
      toast.success(MESSAGES.PORTFOLIO.UPDATE_SUCCESS);
      queryClient.invalidateQueries();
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
      <BreadCrumbs path="portfolio" page="Edit" />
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
            <Label>Project Type</Label>
            <Select
              value={formData.projectCategory}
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
          <div className="space-y-3">
            <Label>Order (1, 2, 3) </Label>
            <Input
              name="order"
              value={Number(formData.order)}
              onChange={handleChange}
              placeholder="1"
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Cover Image (375 * 290)</Label>
          <S3UploadForm
            id={"portfolio-image"}
            multiple={false}
            onUploadComplete={handleUploadPortfolioImage}
          />

          <figure>
            {portfolioImage && (
              <Image
                src={portfolioImage}
                alt="portfolio-image"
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
                formData.isPublished ? "text-green-600" : "text-red-500"
              }`}
            >
              {formData.isPublished ? "Active" : "Inactive"}
            </span>
            <Switch
              checked={formData.isPublished}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({
                  ...prev,
                  isPublished: checked,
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

export default PortfolioEdit;
