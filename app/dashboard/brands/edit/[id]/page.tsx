"use client";
import React, { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/components/ui/bread-crumb";
import toast from "react-hot-toast";
import { useParams, useRouter } from "next/navigation";
import { brandService } from "@/services/brand-service";
import { Loader } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";
import { MESSAGES } from "@/constants/messages";
import { Switch } from "@/components/ui/switch";

const BrandsEdit = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [brandImage, setBrandImage] = useState("");

  const [formData, setFormData] = useState({
    id: "",
    title: "",
    imageUrl: "",
    order: "",
    isPublished: true,
  });
  const [errors, setErrors] = useState({
    id: "",
    title: "",
    imageUrl: "",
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

  const handleUploadBrandImage = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      imageUrl: urls[0],
    }));
  };

  useEffect(() => {
    const fetchBrand = async () => {
      try {
        const res = await brandService.fetchById(id);
        const brandData = res?.brand;
        if (!brandData) {
          toast.error(MESSAGES.BRAND.NOT_FOUND);
          return;
        }
        setFormData({
          id: brandData.id || "",
          title: brandData.title || "",
          order: brandData.order || "",
          imageUrl: brandData.imageUrl || "",
          isPublished:
            typeof brandData.isPublished === "boolean"
              ? brandData.isPublished
              : true,
        });
        setBrandImage(brandData.imageUrl || "");
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    };

    fetchBrand();
  }, [id]);

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      ...errors,
    };
    if (!formData.title.trim()) {
      newErrors.title = "Brand title is required";
      toast.error("Brand title is required");
      valid = false;
    }
    if (!formData.imageUrl && !brandImage) {
      newErrors.imageUrl = "Brand Image is required";
      toast.error("Brand Image is required");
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
      await brandService.updateBrand(formData);
      toast.success(MESSAGES.BRAND.UPDATE_SUCCESS);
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
      <BreadCrumbs path="brands" page="Edit" />
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 space-y-8 border  border-zinc-200 rounded-md mt-10"
      >
        <section className="grid md:grid-cols-2 md:gap-6 gap-4">
          <div className="space-y-3">
            <Label>Brand Name</Label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Nepal Tech Innovation"
            />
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
          <Label>Brand Image</Label>
          <S3UploadForm
            id={"brand-image"}
            multiple={false}
            onUploadComplete={handleUploadBrandImage}
          />

          <figure>
            {brandImage && (
              <Image
                src={brandImage}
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
        <Button type="submit" disabled={loading}>
          {loading ? (
            <div className="flex gap-2">
              <Loader className="animate-spin h-4 w-4" />
              Updating
            </div>
          ) : (
            "Update"
          )}
        </Button>{" "}
      </form>
    </div>
  );
};

export default BrandsEdit;
