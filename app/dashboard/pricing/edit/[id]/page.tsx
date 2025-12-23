"use client";
import React, { useEffect, useState } from "react";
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
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { pricingService } from "@/services/pricing-service";
import { MESSAGES } from "@/constants/messages";
import { Loader } from "lucide-react";
import { Feature } from "@/types/pricing";
import { Switch } from "@/components/ui/switch";

const PricingEdit = () => {
  const params = useParams();
  const id = params.id as string;
  const [questions, setQuestions] = useState<string[]>([]);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    serviceCategory: "",
    price: 0,
    order: 0,
    description: "",
    features: [],
    isActive: true,
  });
  const [errors, setErrors] = useState({
    name: "",
    serviceCategory: "",
    price: "",
    description: "",
    features: [],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" || name === "order" ? Number(value) : value,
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

  useEffect(() => {
    const fetchPackage = async () => {
      const res = await pricingService.fetchById(id);

      const packageData = res.package;

      setFormData({
        id: packageData.id || "",
        name: packageData.name || "",
        description: packageData.description || "",
        price: packageData.price || "",
        order: Number(packageData.order) || 0,
        serviceCategory: packageData.serviceCategory || "",
        isActive: packageData.isActive || "",
        features: packageData.features || [],
      });

      if (Array.isArray(packageData.features)) {
        setQuestions(packageData.features.map((f: Feature) => f.title));
      }
    };

    fetchPackage();
  }, [id]);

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

    if (!formData.description.trim()) {
      newErrors.description = " description is required";
      toast.error(" description is required");
      valid = false;
    }
    if (questions.length == 0) {
      newErrors.description = " feature is required";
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

      await pricingService.updatePackage(payload);
      toast.success(MESSAGES.PACKAGE.UPDATE_SUCCESS);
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
      <BreadCrumbs path="pricing" page="Edit" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 space-y-8 border  border-primarymain/20 rounded-md mt-10"
      >
        <section className="grid md:grid-cols-2 md:gap-6 gap-4">
          <div className="space-y-3">
            <Label>Package Type</Label>
            <Select
              value={formData.serviceCategory}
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
            <Label>Order (1, 2, 3) </Label>
            <Input
              type="number"
              name="order"
              value={Number(formData.order)}
              onChange={handleChange}
              placeholder="1"
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Package Desc</Label>
          <Input
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Best for small business"
          />
        </div>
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

export default PricingEdit;
