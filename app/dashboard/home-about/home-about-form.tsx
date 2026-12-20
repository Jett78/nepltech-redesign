"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AboutPageContent } from "@/types/about-page";
import { Users } from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";
import {
  ContentPageHeader,
  formCardClass,
  SaveRow,
  SectionHeader,
  textareaClass,
  useContentSave,
} from "../about/form-shared";

const HomeAboutContentForm = ({
  initialContent,
}: {
  initialContent: AboutPageContent;
}) => {
  const { loading, save } = useContentSave(
    "Homepage about saved successfully"
  );
  const [formData, setFormData] = useState<AboutPageContent>(initialContent);
  const [highlights, setHighlights] = useState(
    (initialContent.homeAboutHighlights ?? []).join("\n")
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (urls: string[]) => {
    if (urls[0]) {
      setFormData((prev) => ({ ...prev, homeAboutImage: urls[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await save({
      homeAboutEyebrow: formData.homeAboutEyebrow,
      homeAboutTitle: formData.homeAboutTitle,
      homeAboutDescription: formData.homeAboutDescription,
      homeAboutImage: formData.homeAboutImage,
      homeAboutBadgeTitle: formData.homeAboutBadgeTitle,
      homeAboutBadgeSubtitle: formData.homeAboutBadgeSubtitle,
      homeAboutHighlights: highlights
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      homeAboutButtonText: formData.homeAboutButtonText,
      homeAboutButtonLink: formData.homeAboutButtonLink,
    });
  };

  return (
    <div>
      <ContentPageHeader
        path="home-about"
        page="Homepage About"
        icon={<Users className="h-5 w-5" />}
        title="Homepage About"
        subtitle="The About Us block under the homepage hero."
      />

      <form onSubmit={handleSubmit} className={formCardClass}>
        <section className="space-y-6">
          <SectionHeader
            icon={<Users className="h-5 w-5" />}
            title="Homepage About"
            hint="Eyebrow, title, description, checklist and photo"
          />
          <div className="grid md:grid-cols-2 md:gap-8 gap-4">
            <div className="space-y-3">
              <Label>Eyebrow</Label>
              <Input
                name="homeAboutEyebrow"
                value={formData.homeAboutEyebrow ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-3">
              <Label>Title</Label>
              <Input
                name="homeAboutTitle"
                value={formData.homeAboutTitle ?? ""}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label>Description</Label>
            <textarea
              name="homeAboutDescription"
              rows={5}
              className={textareaClass}
              value={formData.homeAboutDescription ?? ""}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-3">
            <Label>Checklist Items (one per line)</Label>
            <textarea
              rows={4}
              className={textareaClass}
              value={highlights}
              onChange={(e) => setHighlights(e.target.value)}
            />
          </div>
          <div className="grid md:grid-cols-2 md:gap-8 gap-4">
            <div className="space-y-3">
              <Label>Photo Badge Title</Label>
              <Input
                name="homeAboutBadgeTitle"
                value={formData.homeAboutBadgeTitle ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-3">
              <Label>Photo Badge Subtitle</Label>
              <Input
                name="homeAboutBadgeSubtitle"
                value={formData.homeAboutBadgeSubtitle ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-3">
              <Label>Button Text</Label>
              <Input
                name="homeAboutButtonText"
                value={formData.homeAboutButtonText ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-3">
              <Label>Button Link</Label>
              <Input
                name="homeAboutButtonLink"
                value={formData.homeAboutButtonLink ?? ""}
                onChange={handleChange}
                placeholder="/about"
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label>Image URL</Label>
            <Input
              name="homeAboutImage"
              value={formData.homeAboutImage ?? ""}
              onChange={handleChange}
            />
            <S3UploadForm
              id="home-about-image"
              multiple={false}
              onUploadComplete={handleImageUpload}
              isrequired={false}
            />
            {formData.homeAboutImage && (
              <Image
                src={formData.homeAboutImage}
                alt="Homepage about image preview"
                width={320}
                height={200}
                className="mt-2 h-32 w-auto rounded-lg object-cover"
              />
            )}
          </div>
        </section>

        <SaveRow loading={loading} label="Save Homepage About" />
      </form>
    </div>
  );
};

export default HomeAboutContentForm;
