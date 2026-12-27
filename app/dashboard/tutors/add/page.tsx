"use client";
import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { MESSAGES } from "@/constants/messages";
import S3UploadForm from "@/lib/s3-upload";
import { Loader } from "lucide-react";
import { tutorService } from "@/services/tutorService";

const TutorAdd = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    avatar: "",
    role: "",
    about: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    avatar: "",
    role: "",
    about: "",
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

  const handleUploadTutorImage = (urls: string[]) => {
    setFormData((prev) => ({
      ...prev,
      avatar: urls[0],
    }));
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      ...errors,
    };
    if (!formData.name.trim()) {
      newErrors.name = " Full Name  is required";
      toast.error(" Full Name  is required");
      valid = false;
    }
    if (!formData.avatar) {
      newErrors.avatar = " Avatar is required";
      toast.error(" Avatar is required");
      valid = false;
    }
    if (!formData.role) {
      newErrors.role = " Role is required";
      toast.error(" Role is required");
      valid = false;
    }
    if (!formData.about) {
      newErrors.about = " Description is required";
      toast.error(" Description is required");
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

      await tutorService.createTutor(formData);
      toast.success(MESSAGES.TUTOR.CREATE_SUCCESS);
      queryClient.invalidateQueries();
      router.push("/dashboard/tutors");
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
      <BreadCrumbs path="tutors" page="Add" />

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
              required
            />
          </div>
          <div className="space-y-3">
            <Label>Role</Label>
            <Input
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="SEO Expert"
              required
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>About the Tutor</Label>
          <textarea
            rows={12}
            name="about"
            value={formData.about}
            onChange={handleChange}
            placeholder="John Doe is a SEO Expert with 5 years of experience"
            className="outline-none text-sm focus-visible:ring-blue-300 focus-visible:ring-[1px] border rounded-md w-full p-2"
          />
        </div>
        <div className="space-y-3">
          <Label>Profile Cover</Label>
          <S3UploadForm
            id={"tutor-image"}
            multiple={false}
            onUploadComplete={handleUploadTutorImage}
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

export default TutorAdd;
