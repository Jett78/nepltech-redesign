"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { pricingService } from "@/services/pricing-service";
import { MESSAGES } from "@/constants/messages";
import { Loader } from "lucide-react";

const PricingAdd = () => {
  const [questions, setQuestions] = useState<string[]>([]);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    serviceCategory: "",
    price: 0,
    description: "",
    features: [],
  });
  const [errors, setErrors] = useState({
    name: "",
    serviceCategory: "",
    price: "",
    description: "",
    features: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const handleQuestionInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && e.currentTarget.value.trim()) {
      e.preventDefault();
      const newQues = e.currentTarget.value.trim();
      if (!questions.includes(newQues)) {
        setQuestions((prev) => [...prev, newQues]);
      }
      e.currentTarget.value = "";
    }
  };

  const removeQuestion = (quesToRemove: string) => {
    setQuestions((prevquestions) =>
      prevquestions.filter((ques) => ques !== quesToRemove)
    );
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      ...errors,
    };
    if (!formData.name.trim()) {
      newErrors.name = " Package Name is required";
      toast.error(" Package Name is required");
      valid = false;
    }
    if (!formData.serviceCategory) {
      newErrors.serviceCategory = "  Package Type is required";
      toast.error("  Package Type is required");
      valid = false;
    }
    if (formData.price == 0) {
      newErrors.price = "price is required";
      toast.error(" price is required");
      valid = false;
    }
    if (!formData.description) {
      newErrors.description = " description is required";
      toast.error(" description is required");
      valid = false;
    }
    if (questions.length === 0) {
      newErrors.features = " feature is required";
      toast.error(" feature is required");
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
        features: questions.map((q) => ({
          title: q,
        })),
      };

      await pricingService.createPackage(payload);
      toast.success(MESSAGES.PACKAGE.CREATE_SUCCESS);
      router.push("/dashboard/pricing");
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
      <BreadCrumbs path="pricing" page="Add" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 space-y-8 border  border-primarymain/20 rounded-md mt-10"
      >
        <section className="grid md:grid-cols-2 md:gap-6 gap-4">
          <div className="space-y-3">
            <Label>Package Type</Label>
            <Select
              onValueChange={(value) =>
                setFormData((prev) => ({
                  ...prev,
                  serviceCategory: value,
                }))
              }
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue
                  placeholder="Package Type"
                  defaultValue={formData.serviceCategory}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Digital Marketting">
                  Digital Marketting
                </SelectItem>
                {/* <SelectItem value="Web Development">Web Development</SelectItem>

                <SelectItem value="SEO">SEO</SelectItem>
                <SelectItem value="Graphic Design">Graphic Design</SelectItem> */}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <Label>Package Plan</Label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Business Plan"
            />
          </div>
          <div className="space-y-3">
            <Label>Package Price (Rs.)</Label>
            <Input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="5000"
            />
          </div>
          <div className="space-y-3">
            <Label>Package Desc</Label>
            <Input
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Best for small business"
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Package Features (Hit Enter after adding features)</Label>
          <div className="flex flex-wrap gap-4 ">
            <Input
              type="text"
              onKeyDown={handleQuestionInput}
              placeholder="e.g., 5 Social Media Platforms"
            />

            {questions.map((ques, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md flex items-center gap-1"
              >
                {ques}
                <button
                  type="button"
                  onClick={() => removeQuestion(ques)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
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

export default PricingAdd;
