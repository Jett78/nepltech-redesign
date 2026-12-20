"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AboutPageContent } from "@/types/about-page";
import { Home } from "lucide-react";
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

const toLines = (items?: string[] | null) => (items ?? []).join("\n");
const fromLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const HeroContentForm = ({
  initialContent,
}: {
  initialContent: AboutPageContent;
}) => {
  const { loading, save } = useContentSave("Homepage hero saved successfully");
  const [formData, setFormData] = useState<AboutPageContent>(initialContent);
  const [flipWords, setFlipWords] = useState(
    toLines(initialContent.homeHeroFlipWords)
  );
  const [features, setFeatures] = useState(
    toLines(initialContent.homeHeroFeatures)
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (urls: string[]) => {
    if (urls[0]) {
      setFormData((prev) => ({ ...prev, homeHeroImage: urls[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await save({
      homeHeroBadge: formData.homeHeroBadge,
      homeHeroTitleLine1: formData.homeHeroTitleLine1,
      homeHeroTitleLine2: formData.homeHeroTitleLine2,
      homeHeroFlipWords: fromLines(flipWords),
      homeHeroDescription: formData.homeHeroDescription,
      homeHeroPrimaryText: formData.homeHeroPrimaryText,
      homeHeroPrimaryLink: formData.homeHeroPrimaryLink,
      homeHeroSecondaryText: formData.homeHeroSecondaryText,
      homeHeroSecondaryLink: formData.homeHeroSecondaryLink,
      homeHeroImage: formData.homeHeroImage,
      homeHeroFeatures: fromLines(features),
    });
  };

  return (
    <div>
      <ContentPageHeader
        path="hero"
        page="Homepage Hero"
        icon={<Home className="h-5 w-5" />}
        title="Homepage Hero"
        subtitle="The first section visitors see on the homepage."
      />

      <form onSubmit={handleSubmit} className={formCardClass}>
        <section className="space-y-6">
          <SectionHeader
            icon={<Home className="h-5 w-5" />}
            title="Homepage Hero"
            hint="Badge, headline, buttons and the hero image"
          />
          <div className="space-y-3">
            <Label>Badge</Label>
            <Input
              name="homeHeroBadge"
              value={formData.homeHeroBadge ?? ""}
              onChange={handleChange}
            />
          </div>
          <div className="grid md:grid-cols-2 md:gap-8 gap-4">
            <div className="space-y-3">
              <Label>Title Line 1</Label>
              <Input
                name="homeHeroTitleLine1"
                value={formData.homeHeroTitleLine1 ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-3">
              <Label>Title Line 2</Label>
              <Input
                name="homeHeroTitleLine2"
                value={formData.homeHeroTitleLine2 ?? ""}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label>Rotating Words (one per line)</Label>
            <textarea
              rows={4}
              className={textareaClass}
              value={flipWords}
              onChange={(e) => setFlipWords(e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <Label>Description</Label>
            <textarea
              name="homeHeroDescription"
              rows={3}
              className={textareaClass}
              value={formData.homeHeroDescription ?? ""}
              onChange={handleChange}
            />
          </div>
          <div className="grid md:grid-cols-2 md:gap-8 gap-4">
            <div className="space-y-3">
              <Label>Primary Button Text</Label>
              <Input
                name="homeHeroPrimaryText"
                value={formData.homeHeroPrimaryText ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-3">
              <Label>Primary Button Link</Label>
              <Input
                name="homeHeroPrimaryLink"
                value={formData.homeHeroPrimaryLink ?? ""}
                onChange={handleChange}
                placeholder="/contact"
              />
            </div>
            <div className="space-y-3">
              <Label>Secondary Button Text</Label>
              <Input
                name="homeHeroSecondaryText"
                value={formData.homeHeroSecondaryText ?? ""}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-3">
              <Label>Secondary Button Link</Label>
              <Input
                name="homeHeroSecondaryLink"
                value={formData.homeHeroSecondaryLink ?? ""}
                onChange={handleChange}
                placeholder="/portfolio"
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label>Feature Pills (one per line)</Label>
            <textarea
              rows={4}
              className={textareaClass}
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <Label>Hero Image URL</Label>
            <Input
              name="homeHeroImage"
              value={formData.homeHeroImage ?? ""}
              onChange={handleChange}
            />
            <S3UploadForm
              id="hero-image"
              multiple={false}
              onUploadComplete={handleImageUpload}
              isrequired={false}
            />
            {formData.homeHeroImage && (
              <Image
                src={formData.homeHeroImage}
                alt="Hero image preview"
                width={320}
                height={200}
                className="mt-2 h-32 w-auto rounded-lg object-contain"
              />
            )}
          </div>
        </section>

        <SaveRow loading={loading} label="Save Hero" />
      </form>
    </div>
  );
};

export default HeroContentForm;
