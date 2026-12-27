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
import ReactQuillEditor from "@/lib/react-quill";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { Loader } from "lucide-react";
import { MESSAGES } from "@/constants/messages";
import { careerService } from "@/services/career-service";
import { Feature } from "@/types/pricing";
import FeatureList from "@/components/ui/feature-list";

const CareersAdd = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    jobDescription: "",
    jobRequirement: "",
    location: "",
    type: "",
    salary: "",
    questions: [] as Feature[],
    isActive: true,
  });
  const [errors, setErrors] = useState({
    title: "",
    jobDescription: "",
    jobRequirement: "",
    location: "",
    type: "",
    salary: "",
    questions: "",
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

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      ...errors,
    };
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
      toast.error("Title is required");
      valid = false;
    }
    if (!formData.jobDescription.replace(/<[^>]+>/g, "").trim()) {
      newErrors.jobDescription = "job Description is required";
      toast.error("job Description is required");
      valid = false;
    }
    if (!formData.jobRequirement.replace(/<[^>]+>/g, "").trim()) {
      newErrors.jobRequirement = "job Requirement is required";
      toast.error("job Requirement is required");
      valid = false;
    }

    if (!formData.location.trim()) {
      newErrors.location = "Job location is required";
      toast.error("Job location is required");
      valid = false;
    }
    if (!formData.type) {
      newErrors.type = "Job type is required";
      toast.error("Job type is required");
      valid = false;
    }
    if (!formData.salary) {
      newErrors.salary = " salary is required";
      toast.error(" salary is required");
      valid = false;
    }
    if (formData.questions.length === 0) {
      newErrors.questions = " Questions are required";
      toast.error(" Questions are required");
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

      const payload = {
        ...formData,
        questions: formData.questions.map((q) => ({
          text: q.title,
        })),
      };

      await careerService.createCareer(payload);
      toast.success(MESSAGES.CAREER.CREATE_SUCCESS);
      queryClient.invalidateQueries();
      router.push("/dashboard/careers");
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
      <BreadCrumbs path="careers" page="Add" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 space-y-8 border  border-zinc-200 rounded-md mt-10"
      >
        <div className="space-y-3">
          <Label>Job Title</Label>
          <Input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Graphics Designer"
          />
        </div>
        <section className="grid md:grid-cols-3 md:gap-8 gap-4">
          <div className="space-y-3">
            <Label>Work Location</Label>
            <Input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Kathmandu , Nepal"
            />
          </div>
          <div className="space-y-3">
            <Label>Job Type</Label>
            <Select
              onValueChange={(value) =>
                setFormData((prev) => ({
                  ...prev,
                  type: value,
                }))
              }
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue
                  placeholder="Job Type"
                  defaultValue={formData.type}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Onsite">Onsite</SelectItem>
                <SelectItem value="Remote">Remote</SelectItem>
                <SelectItem value="Hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <Label>Salary</Label>
            <Input
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="eg: Rs. 50000/per month"
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Job Description</Label>
          <ReactQuillEditor
            name="jobDescription"
            value={formData.jobDescription}
            onChange={handleChange}
            className="h-[20em] mb-26"
          />
        </div>
        <div className="space-y-3">
          <Label>Job Requirements</Label>
          <ReactQuillEditor
            name="jobRequirement"
            value={formData.jobRequirement}
            onChange={handleChange}
            className="h-[20em] mb-26"
          />
        </div>
        <div className="space-y-3">
          <Label>Questions</Label>
          <FeatureList
            features={formData.questions}
            onChange={(features) =>
              setFormData((prev) => ({ ...prev, questions: features }))
            }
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

export default CareersAdd;
