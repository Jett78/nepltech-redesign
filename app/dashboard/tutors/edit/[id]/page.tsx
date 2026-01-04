"use client";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { MESSAGES } from "@/constants/messages";
import S3UploadForm from "@/lib/s3-upload";
import { Loader } from "lucide-react";
import { tutorService } from "@/services/tutorService";
import Image from "next/image";

const TutorEdit = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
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
  const [tutorImage, setTutorImage] = useState("");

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

  useEffect(() => {
    const fetchTutor = async () => {
      const res = await tutorService.fetchById(id);
      const tutorData = res.tutor;

      setFormData({
        id: tutorData.id || "",
        name: tutorData.name || "",
        role: tutorData.role || "",
        email: tutorData.email || "",
        avatar: tutorData.avatar || "",
        phone: tutorData.phone || "",
        experience: tutorData.experience || "",
      });
      setTutorImage(tutorData.avatar || "");
    };

    fetchTutor();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      await tutorService.updateTutor(formData);
      toast.success(MESSAGES.TUTOR.UPDATE_SUCCESS);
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
      <BreadCrumbs path="tutors" page="Edit" />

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
            />
          </div>
          <div className="space-y-3">
            <Label>Role</Label>
            <Input
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="SEO Expert"
            />
          </div>
          <div className="space-y-3">
            <Label>Email</Label>
            <Input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="John@gmail.com"
            />
          </div>
          <div className="space-y-3">
            <Label>Contact</Label>
            <Input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="98-0000000"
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
          />
        </div>
        <div className="space-y-3">
          <Label>Profile Cover</Label>
          <S3UploadForm
            id={"tutor-image-edit"}
            multiple={false}
            onUploadComplete={handleUploadTutorImage}
            isrequired={false}
          />

          <figure>
            {tutorImage && (
              <Image
                src={tutorImage}
                alt="tutor-image"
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

export default TutorEdit;
