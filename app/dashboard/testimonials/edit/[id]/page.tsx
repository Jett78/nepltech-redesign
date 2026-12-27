"use client";
import React, { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { testimonialService } from "@/services/testimonial-service";
import { MESSAGES } from "@/constants/messages";
import S3UploadForm from "@/lib/s3-upload";
import { Loader } from "lucide-react";
import Image from "next/image";

const TestimonialsEdit = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const queryClient = useQueryClient();
  const [testimonialImage, setTestimonialImage] = useState("");

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    avatar: "",
    designation: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    avatar: "",
    designation: "",
    message: "",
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

  const handleUploadTestimonialImage = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      avatar: urls[0],
    }));
  };

  useEffect(() => {
    const fetchTestimonial = async () => {
      const res = await testimonialService.fetchById(id);

      const testimonialData = res.testimonial;

      setFormData({
        id: testimonialData.id || "",
        name: testimonialData.name || "",
        designation: testimonialData.designation || "",
        message: testimonialData.message || "",
        avatar: testimonialData.avatar || "",
      });
      setTestimonialImage(testimonialData.avatar || "");
    };

    fetchTestimonial();
  }, [id]);

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      ...errors,
    };
    if (!formData.name.trim()) {
      newErrors.name = " name is required";
      toast.error(" name is required");
      valid = false;
    }
    if (!formData.avatar) {
      newErrors.avatar = " Avatar is required";
      toast.error(" Avatar is required");
      valid = false;
    }
    if (!formData.designation) {
      newErrors.designation = " Designation is required";
      toast.error(" Designation is required");
      valid = false;
    }
    if (!formData.message) {
      newErrors.message = " Message is required";
      toast.error(" Message is required");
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

      await testimonialService.updateTestimonial(formData);
      toast.success(MESSAGES.TESTIMONIAL.UPDATE_SUCCESS);
      queryClient.invalidateQueries();
      router.push("/dashboard/testimonials");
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
      <BreadCrumbs path="testimonials" page="Edit" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 space-y-8  rounded-md mt-10"
      >
        <section className="grid md:grid-cols-2 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Full Name</Label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-3">
            <Label>Designation</Label>
            <Input
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder="Sales Manager"
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Message</Label>
          <textarea
            rows={12}
            name="message"
            maxLength={200}
            value={formData.message}
            onChange={handleChange}
            placeholder="The Company did their Best"
            className="outline-none text-sm focus-visible:ring-blue-300 focus-visible:ring-[1px] border rounded-md w-full p-2"
          />
        </div>
        <div className="space-y-3">
          <Label>Profile Cover</Label>
          <S3UploadForm
            id={"testimonial-image"}
            multiple={false}
            onUploadComplete={handleUploadTestimonialImage}
            isrequired={false}
          />

          <figure>
            {testimonialImage && (
              <Image
                src={testimonialImage}
                alt="testimonial-image"
                width={500}
                height={500}
                className="h-[20em] w-full object-contain"
              />
            )}
          </figure>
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

export default TestimonialsEdit;
