"use client";
import React, { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { serviceService } from "@/services/service-service";
import { useParams, useRouter } from "next/navigation";
import { Loader } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";
import { MESSAGES } from "@/constants/messages";
import BreadCrumbs from "@/components/ui/bread-crumb";
import SubServicesEditor from "../../sub-services-editor";
import { SubService } from "@/types/service";

const ServiceEdit = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [serviceImage, setServiceImage] = useState("");
  const [subServices, setSubServices] = useState<SubService[]>([]);

  const [formData, setFormData] = useState({
    id: "",
    title: "",
    description: "",
    coverImage: "",
    sortOrder: 0,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "sortOrder" ? Number(value) : value,
    }));
  };

  const handleUploadServiceImage = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      coverImage: urls[0],
    }));
    setServiceImage(urls[0]);
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      toast.error("Service title is required");
      return false;
    }
    if (!formData.description.trim()) {
      toast.error("Service description is required");
      return false;
    }
    return true;
  };

  useEffect(() => {
    const fetchService = async () => {
      const res = await serviceService.fetchById(id);

      const serviceData = res.service;

      setFormData({
        id: serviceData.id || "",
        title: serviceData.title || "",
        description: serviceData.description || "",
        coverImage: serviceData.coverImage || "",
        sortOrder: serviceData.sortOrder ?? 0,
      });
      setServiceImage(serviceData.coverImage || "");
      setSubServices(
        Array.isArray(serviceData.subServices) ? serviceData.subServices : []
      );
    };

    fetchService();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      await serviceService.updateService({
        ...formData,
        subServices: subServices.filter((s) => s.name.trim()),
      });
      toast.success(MESSAGES.SERVICES.UPDATE_SUCCESS);
      queryClient.invalidateQueries();
      router.push("/dashboard/services");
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
      <BreadCrumbs path="services" page="Edit" />
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 space-y-8 border  border-zinc-200 rounded-md mt-10"
      >
        <section className="grid md:grid-cols-2 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Service Title</Label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Web Development"
            />
          </div>

          <div className="space-y-3">
            <Label>Sort Order</Label>
            <Input
              name="sortOrder"
              type="number"
              value={formData.sortOrder}
              onChange={handleChange}
              placeholder="1"
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Description</Label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Brief description of the service"
            rows={4}
            className="flex w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
        <div className="space-y-3">
          <Label>Cover Image</Label>
          <S3UploadForm
            id={"service-image"}
            multiple={false}
            onUploadComplete={handleUploadServiceImage}
          />

          <figure>
            {serviceImage && (
              <Image
                src={serviceImage}
                alt="service-image"
                width={500}
                height={500}
                className="h-[20em] w-full object-contain"
              />
            )}
          </figure>
        </div>

        <SubServicesEditor value={subServices} onChange={setSubServices} />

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

export default ServiceEdit;
