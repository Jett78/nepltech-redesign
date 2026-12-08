"use client";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { siteSettingService } from "@/services/site-setting-service";
import { SITE_DEFAULTS } from "@/constants/site-defaults";
import { SiteSetting } from "@/types/site-setting";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";

const textareaClass =
  "flex w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const CompanyProfilePage = () => {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState<SiteSetting>({ ...SITE_DEFAULTS });

  useEffect(() => {
    const load = async () => {
      try {
        const setting = await siteSettingService.fetchSiteSetting();
        if (setting) {
          setFormData({ ...SITE_DEFAULTS, ...setting });
        }
      } catch {
        // keep defaults; the form still saves fine
      } finally {
        setFetching(false);
      }
    };
    load();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload =
    (field: "logoUrl" | "footerLogoUrl" | "faviconUrl") => (urls: string[]) => {
      if (urls[0]) {
        setFormData((prev) => ({ ...prev, [field]: urls[0] }));
      }
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.siteName.trim()) {
      toast.error("Company name is required");
      return;
    }
    setLoading(true);
    try {
      await siteSettingService.updateSiteSetting(formData);
      toast.success("Company profile saved successfully");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save profile"
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center gap-2 text-sm text-zinc-500">
        <Loader className="animate-spin h-4 w-4" /> Loading company profile...
      </div>
    );
  }

  return (
    <div>
      <BreadCrumbs path="company-profile" page="Profile" />
      <h2 className="text-secondarymain text-base font-semibold mt-4 mb-1">
        Company Profile
      </h2>
      <p className="text-sm text-zinc-500 mb-6">
        Manage your company information. These details appear across the whole
        website — footer, contact page and buttons.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <section className="bg-white rounded-md border border-zinc-200 p-6 space-y-6">
          <h3 className="text-sm font-semibold text-zinc-800">
            Company Information
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label>Company Name</Label>
              <Input
                name="siteName"
                value={formData.siteName}
                onChange={handleChange}
                placeholder="Enter company name"
                className="bg-white"
              />
            </div>
            <div className="space-y-3">
              <Label>Email</Label>
              <Input
                name="contactEmail"
                value={formData.contactEmail ?? ""}
                onChange={handleChange}
                placeholder="info@company.com"
                className="bg-white"
              />
            </div>
            <div className="space-y-3">
              <Label>Phone Number</Label>
              <Input
                name="phoneNumber"
                value={formData.phoneNumber ?? ""}
                onChange={handleChange}
                placeholder="01-5922332"
                className="bg-white"
              />
            </div>
            <div className="space-y-3">
              <Label>WhatsApp Number</Label>
              <Input
                name="whatsappNumber"
                value={formData.whatsappNumber ?? ""}
                onChange={handleChange}
                placeholder="9703808520"
                className="bg-white"
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label>Address</Label>
            <Input
              name="address"
              value={formData.address ?? ""}
              onChange={handleChange}
              placeholder="Khumaltar, Lalitpur"
              className="bg-white"
            />
          </div>
          <div className="space-y-3">
            <Label>Company Description</Label>
            <textarea
              name="siteDescription"
              value={formData.siteDescription ?? ""}
              onChange={handleChange}
              placeholder="Tell us about your company..."
              rows={4}
              className={textareaClass}
            />
          </div>
          <div className="space-y-3">
            <Label>Google Map Embed</Label>
            <textarea
              name="googleMap"
              value={formData.googleMap ?? ""}
              onChange={handleChange}
              placeholder="<iframe>...</iframe> or the embed URL"
              rows={3}
              className={textareaClass}
            />
          </div>
        </section>

        <section className="bg-white rounded-md border border-zinc-200 p-6 space-y-6">
          <h3 className="text-sm font-semibold text-zinc-800">Social Media</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label>Facebook</Label>
              <Input
                name="facebookUrl"
                value={formData.facebookUrl ?? ""}
                onChange={handleChange}
                placeholder="https://facebook.com/yourpage"
                className="bg-white"
              />
            </div>
            <div className="space-y-3">
              <Label>Instagram</Label>
              <Input
                name="instagramUrl"
                value={formData.instagramUrl ?? ""}
                onChange={handleChange}
                placeholder="https://instagram.com/yourpage"
                className="bg-white"
              />
            </div>
            <div className="space-y-3">
              <Label>TikTok</Label>
              <Input
                name="tiktokUrl"
                value={formData.tiktokUrl ?? ""}
                onChange={handleChange}
                placeholder="https://tiktok.com/@yourpage"
                className="bg-white"
              />
            </div>
            <div className="space-y-3">
              <Label>Twitter / X</Label>
              <Input
                name="twitterUrl"
                value={formData.twitterUrl ?? ""}
                onChange={handleChange}
                placeholder="https://x.com/yourpage"
                className="bg-white"
              />
            </div>
            <div className="space-y-3">
              <Label>LinkedIn</Label>
              <Input
                name="linkedinUrl"
                value={formData.linkedinUrl ?? ""}
                onChange={handleChange}
                placeholder="https://linkedin.com/company/yourpage"
                className="bg-white"
              />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-md border border-zinc-200 p-6 space-y-6">
          <h3 className="text-sm font-semibold text-zinc-800">Logos</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {(
              [
                { field: "logoUrl", label: "Main Logo" },
                { field: "footerLogoUrl", label: "Footer Logo" },
                { field: "faviconUrl", label: "Favicon" },
              ] as const
            ).map(({ field, label }) => (
              <div key={field} className="space-y-3">
                <Label>{label}</Label>
                <Input
                  name={field}
                  value={formData[field] ?? ""}
                  onChange={handleChange}
                  placeholder="Paste image URL"
                  className="bg-white"
                />
                <S3UploadForm
                  id={`company-${field}`}
                  multiple={false}
                  onUploadComplete={handleLogoUpload(field)}
                  isrequired={false}
                />
                {formData[field] ? (
                  <div className="rounded-md border border-zinc-200 bg-zinc-50 p-3">
                    <Image
                      src={formData[field] as string}
                      alt={label}
                      width={200}
                      height={80}
                      className="h-12 w-auto object-contain"
                      unoptimized
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-400">
            Leave a logo empty to keep the current website logo.
          </p>
        </section>

        <Button type="submit" disabled={loading}>
          {loading ? (
            <div className="flex gap-2">
              <Loader className="animate-spin h-4 w-4" />
              Saving
            </div>
          ) : (
            "Save Changes"
          )}
        </Button>
      </form>
    </div>
  );
};

export default CompanyProfilePage;
