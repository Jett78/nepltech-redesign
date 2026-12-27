"use client";
import React, { useEffect, useState } from "react";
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
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { pricingService } from "@/services/pricing-service";
import { MESSAGES } from "@/constants/messages";
import { Loader } from "lucide-react";
import { Feature } from "@/types/pricing";
import { Switch } from "@/components/ui/switch";
import FeatureList from "@/components/ui/feature-list";

const PricingEdit = () => {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    serviceCategory: "",
    price: 0,
    discountedPrice: 0,
    delivery: "",
    revision: "",
    support: "",
    order: "",
    description: "",
    longDescription: "",
    idealFor: "",
    features: [] as Feature[],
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
      [name]:
        name === "price" || name === "order" || name === "discountedPrice"
          ? Number(value)
          : value,
    }));
  };

  useEffect(() => {
    const fetchPackage = async () => {
      const res = await pricingService.fetchById(id);

      const packageData = res.package;

      setFormData({
        id: packageData.id || "",
        name: packageData.name || "",
        description: packageData.description || "",
        longDescription: packageData.longDescription || "",
        idealFor: packageData.idealFor || "",
        price: packageData.price || "",
        discountedPrice: packageData.discountedPrice ?? "",
        delivery: packageData.delivery || "",
        revision: packageData.revision || "",
        support: packageData.support || "",
        order: packageData.order || "",
        serviceCategory: packageData.serviceCategory || "",
        isActive: packageData.isActive || "",
        features: Array.isArray(packageData.features)
          ? packageData.features.map((f: Feature) => ({
              id: f.id,
              title: f.title,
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
    if (formData.features.length === 0) {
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
        discountedPrice: formData.discountedPrice
          ? Number(formData.discountedPrice)
          : null,
        delivery: formData.delivery || null,
        revision: formData.revision || null,
        support: formData.support || null,
        idealFor: formData.idealFor || null,
        longDescription: formData.longDescription || null,
        features: formData.features.map((f) => ({
          title: f.title,
        })),
      };

      await pricingService.updatePackage(payload);
      toast.success(MESSAGES.PACKAGE.UPDATE_SUCCESS);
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
      <BreadCrumbs path="pricing" page="Edit" />

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 space-y-8 border  border-zinc-200 rounded-md mt-10"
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
            <Label>Order (1, 2, 3) </Label>
            <Input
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
          <Label>Ideal For</Label>
          <Input
            name="idealFor"
            value={formData.idealFor}
            onChange={handleChange}
            placeholder="Startups and small businesses"
          />
        </div>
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
