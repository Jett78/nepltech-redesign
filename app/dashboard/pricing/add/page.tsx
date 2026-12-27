"use client";
import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { Feature } from "@/types/pricing";
import FeatureList from "@/components/ui/feature-list";

const PricingAdd = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    serviceCategory: "",
    price: 0,
    discountedPrice: 0,
    description: "",
    longDescription: "",
    idealFor: "",
    delivery: "",
    revision: "",
    support: "",
    features: [] as Feature[],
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
      [name]:
        name === "price" || name === "discountedPrice" ? Number(value) : value,
    }));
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
    if (formData.features.length === 0) {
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
        discountedPrice: formData.discountedPrice || null,
        delivery: formData.delivery || null,
        revision: formData.revision || null,
        support: formData.support || null,
        idealFor: formData.idealFor || null,
        longDescription: formData.longDescription || null,
        features: formData.features.map((f) => ({
          title: f.title,
        })),
      };

      await pricingService.createPackage(payload);
      toast.success(MESSAGES.PACKAGE.CREATE_SUCCESS);
      queryClient.invalidateQueries();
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
        className="bg-white p-4 space-y-8 border  border-zinc-200 rounded-md mt-10"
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
                <SelectItem value="Digital marketing">
                  Digital marketing
                </SelectItem>
                <SelectItem value="Website Development">
                  Website Development
                </SelectItem>
                <SelectItem value="Mobile App Development">
                  Mobile App Development
                </SelectItem>
                <SelectItem value="SEO">SEO</SelectItem>
                <SelectItem value="Web and Domain Hosting">
                  Web and Domain Hosting
                </SelectItem>
                <SelectItem value="Web App Development">
                  Web App Development
                </SelectItem>
                <SelectItem value="Graphic Design">Graphic Design</SelectItem>
                <SelectItem value="Branding">Branding</SelectItem>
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
            <Label>Discounted Price (Rs.)</Label>
            <Input
              type="number"
              name="discountedPrice"
              value={formData.discountedPrice}
              onChange={handleChange}
              placeholder="4500 (optional)"
            />
          </div>
          <div className="space-y-3">
            <Label>Delivery</Label>
            <Input
              name="delivery"
              value={formData.delivery}
              onChange={handleChange}
              placeholder="7 days"
            />
          </div>
          <div className="space-y-3">
            <Label>Revision</Label>
            <Input
              name="revision"
              value={formData.revision}
              onChange={handleChange}
              placeholder="2 rounds"
            />
          </div>
          <div className="space-y-3">
            <Label>Support</Label>
            <Input
              name="support"
              value={formData.support}
              onChange={handleChange}
              placeholder="30 days"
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
          <div className="space-y-3">
            <Label>Ideal For</Label>
            <Input
              name="idealFor"
              value={formData.idealFor}
              onChange={handleChange}
              placeholder="Startups and small businesses"
            />
          </div>
        </section>
        <div className="space-y-3">
          <Label>Long Description</Label>
          <Textarea
            name="longDescription"
            value={formData.longDescription}
            onChange={handleChange}
            placeholder="Detailed description of the package..."
          />
        </div>
        <div className="space-y-3">
          <Label>Package Features</Label>
          <FeatureList
            features={formData.features}
            onChange={(features) =>
              setFormData((prev) => ({ ...prev, features }))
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

export default PricingAdd;
