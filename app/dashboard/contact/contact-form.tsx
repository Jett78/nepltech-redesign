"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AboutPageContent } from "@/types/about-page";
import { Mail } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";
import {
  ContentPageHeader,
  SaveRow,
  SectionHeader,
  useContentSave,
} from "../about/form-shared";

const ContactContentForm = ({
  initialContent,
}: {
  initialContent: AboutPageContent;
}) => {
  const { loading, save } = useContentSave("Contact page saved successfully");
  const [formData, setFormData] = useState<AboutPageContent>(initialContent);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (urls: string[]) => {
    if (urls[0]) {
      setFormData((prev) => ({ ...prev, contactImage: urls[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await save({
      contactImage: formData.contactImage,
      contactInfoTitle: formData.contactInfoTitle,
      contactAvailability: formData.contactAvailability,
      contactFormTitle: formData.contactFormTitle,
      contactFormSubtitle: formData.contactFormSubtitle,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-5xl pb-10">
      <ContentPageHeader
        path="contact"
        page="Contact Page"
        icon={<Mail className="h-5 w-5" />}
        title="Contact Page"
        subtitle="Side image and texts on /contact. Phone, email, address and map come from Company Profile."
      />

      <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <SectionHeader
          icon={<Mail className="h-5 w-5" />}
          title="Contact Page"
          hint="Shown on the public /contact page"
        />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Info Title</Label>
            <Input
              name="contactInfoTitle"
              value={formData.contactInfoTitle}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label>Availability Text</Label>
            <Input
              name="contactAvailability"
              value={formData.contactAvailability}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Form Title</Label>
            <Input
              name="contactFormTitle"
              value={formData.contactFormTitle}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <Label>Form Subtitle</Label>
            <Input
              name="contactFormSubtitle"
              value={formData.contactFormSubtitle}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Side Image URL</Label>
          <Input
            name="contactImage"
            value={formData.contactImage}
            onChange={handleChange}
          />
          <S3UploadForm
            id="contact-side-image"
            multiple={false}
            onUploadComplete={handleImageUpload}
            isrequired={false}
          />
          {formData.contactImage && (
            <Image
              src={formData.contactImage}
              alt="Contact image preview"
              width={320}
              height={200}
              className="mt-2 h-32 w-auto rounded-lg object-cover"
            />
          )}
        </div>
      </section>

      <SaveRow loading={loading} label="Save Contact Page" />
    </form>
  );
};

export default ContactContentForm;
