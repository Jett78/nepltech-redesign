"use client";
import React, { useState } from "react";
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
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    avatar: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    avatar: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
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
    if (!formData.phone) {
      newErrors.phone = " Contact Number is required";
      toast.error(" Contact Number is required");
      valid = false;
    }
    if (!formData.email) {
      newErrors.email = "Email is required";
      toast.error("Email is required");
      valid = false;
    }
    if (!formData.experience) {
      newErrors.experience = " Experience is required";
      toast.error(" Experience is required");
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
        className="bg-white p-6 space-y-8  rounded-md mt-10"
      >
        <section className="grid grid-cols-2 md:gap-8 gap-4">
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
          <div className="space-y-3">
            <Label>Email</Label>
            <Input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="John@gmail.com"
              required
            />
          </div>
          <div className="space-y-3">
            <Label>Contact</Label>
            <Input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="98-0000000"
              required
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Experience</Label>
          <Input
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="5+ years"
            required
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
