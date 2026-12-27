"use client";
import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { brandService } from "@/services/brand-service";
import { MESSAGES } from "@/constants/messages";
import BreadCrumbs from "@/components/ui/bread-crumb";
import S3UploadForm from "@/lib/s3-upload";
import { Loader } from "lucide-react";

const BrandsAdd = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    imageUrl: "",
  });
  const [errors, setErrors] = useState({
    title: "",
    imageUrl: "",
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

  const handleUploadBrandImage = (urls: string[]) => {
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

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      await brandService.createBrand(formData);
      toast.success(MESSAGES.BRAND.CREATE_SUCCESS);
      queryClient.invalidateQueries();
      router.push("/dashboard/brands");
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
      <BreadCrumbs path="brands" page="Add" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 space-y-8 border  border-zinc-200 rounded-md mt-10"
      >
        <section className="grid">
          <div className="space-y-3">
            <Label>Brand Name</Label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Nepal Tech Innovation"
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Brand Image</Label>
          <S3UploadForm
            id={"brand-image"}
            multiple={false}
            onUploadComplete={handleUploadBrandImage}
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

export default BrandsAdd;
