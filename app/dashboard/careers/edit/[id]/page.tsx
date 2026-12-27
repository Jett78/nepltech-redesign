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
import ReactQuillEditor from "@/lib/react-quill";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { Loader } from "lucide-react";
import { MESSAGES } from "@/constants/messages";
import { careerService } from "@/services/career-service";
import { Question } from "@/types/career";
import { Switch } from "@/components/ui/switch";
import { Feature } from "@/types/pricing";
import FeatureList from "@/components/ui/feature-list";

const CareersEdit = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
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

  useEffect(() => {
    const fetchPackage = async () => {
      const res = await careerService.fetchById(id);

      const careerData = res.career;

      setFormData({
        id: careerData.id || "",
        title: careerData.title || "",
        jobDescription: careerData.jobDescription || "",
        jobRequirement: careerData.jobRequirement || "",
        salary: careerData.salary || "",
        location: careerData.location || "",
        type: careerData.type || "",
        isActive: careerData.isActive || "",
        questions: Array.isArray(careerData.questions)
          ? careerData.questions.map((f: Question) => ({
              id: f.id,
              title: f.text,
            }))
          : [],
      });
    };

    fetchPackage();
  }, [id]);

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

      await careerService.updateCareer(payload);
      toast.success(MESSAGES.CAREER.UPDATE_SUCCESS);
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
              value={formData.type}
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
        <div className="space-y-3 flex flex-col ">
          <Label>Status</Label>
          <div className="w-fit flex items-center gap-4 border rounded-lg p-2 bg-gray-50">
            <span
              className={`font-medium text-sm ${
                formData.isActive ? "text-green-600" : "text-red-500"
              }`}
            >
              {formData.isActive ? "Active" : "Inactive"}
            </span>
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({
                  ...prev,
                  isActive: checked,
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

export default CareersEdit;
