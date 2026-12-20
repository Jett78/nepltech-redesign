"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AboutPageContent } from "@/types/about-page";
import { Megaphone } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";
import {
  ContentPageHeader,
  SaveRow,
  SectionHeader,
  textareaClass,
  useContentSave,
} from "../about/form-shared";

const CtaContentForm = ({
  initialContent,
}: {
  initialContent: AboutPageContent;
}) => {
  const { loading, save } = useContentSave("CTA saved successfully");
  const [formData, setFormData] = useState<AboutPageContent>(initialContent);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (urls: string[]) => {
    if (urls[0]) {
      setFormData((prev) => ({ ...prev, ctaImage: urls[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await save({
      ctaEyebrow: formData.ctaEyebrow,
      ctaTitle: formData.ctaTitle,
      ctaDescription: formData.ctaDescription,
      ctaButtonText: formData.ctaButtonText,
      ctaButtonLink: formData.ctaButtonLink,
      ctaImage: formData.ctaImage,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-5xl pb-10">
      <ContentPageHeader
        path="cta"
        page="CTA"
        icon={<Megaphone className="h-5 w-5" />}
        title="CTA Section"
        subtitle="Shown on the homepage, services, portfolio, career and pricing pages."
      />

      <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <SectionHeader
          icon={<Megaphone className="h-5 w-5" />}
          title="CTA Section"
          hint="The call-to-action card with the photo"
        />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Eyebrow</Label>
            <Input
              name="ctaEyebrow"
              value={formData.ctaEyebrow}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label>Title</Label>
            <Input
              name="ctaTitle"
              value={formData.ctaTitle}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Description</Label>
          <textarea
            name="ctaDescription"
            rows={3}
            className={textareaClass}
            value={formData.ctaDescription}
            onChange={handleChange}
          />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Button Text</Label>
            <Input
              name="ctaButtonText"
              value={formData.ctaButtonText}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label>Button Link</Label>
            <Input
              name="ctaButtonLink"
              value={formData.ctaButtonLink}
              onChange={handleChange}
              placeholder="/contact"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Image URL</Label>
          <Input
            name="ctaImage"
            value={formData.ctaImage}
            onChange={handleChange}
          />
          <S3UploadForm
            id="cta-image"
            multiple={false}
            onUploadComplete={handleImageUpload}
            isrequired={false}
          />
          {formData.ctaImage && (
            <Image
              src={formData.ctaImage}
              alt="CTA image preview"
              width={320}
              height={200}
              className="mt-2 h-32 w-auto rounded-lg object-cover"
            />
          )}
        </div>
      </section>

      <SaveRow loading={loading} label="Save CTA" />
    </form>
  );
};

export default CtaContentForm;
