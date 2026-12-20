"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AboutPageContent } from "@/types/about-page";
import {
  Eye,
  HeartHandshake,
  Info,
  Plus,
  Target,
  Trash2,
  Users,
} from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";
import {
  ContentPageHeader,
  SaveRow,
  SectionHeader,
  textareaClass,
  useContentSave,
} from "./form-shared";

const AboutForm = ({
  initialContent,
}: {
  initialContent: AboutPageContent;
}) => {
  const { loading, save } = useContentSave("About page saved successfully");
  const [formData, setFormData] = useState<AboutPageContent>(initialContent);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (urls: string[]) => {
    if (urls[0]) {
      setFormData((prev) => ({ ...prev, whoImage: urls[0] }));
    }
  };

  const updatePoint = (index: number, value: string) =>
    setFormData((prev) => ({
      ...prev,
      missionPoints: prev.missionPoints.map((point, i) =>
        i === index ? value : point
      ),
    }));

  const updateValue = (index: number, field: "title" | "text", value: string) =>
    setFormData((prev) => ({
      ...prev,
      coreValues: prev.coreValues.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await save({
      heroBadge: formData.heroBadge,
      heroTitle: formData.heroTitle,
      heroDescription: formData.heroDescription,
      whoBadge: formData.whoBadge,
      whoTitle: formData.whoTitle,
      whoDescription: formData.whoDescription,
      whoImage: formData.whoImage,
      badgeTitle: formData.badgeTitle,
      badgeSubtitle: formData.badgeSubtitle,
      missionBadge: formData.missionBadge,
      missionHeading: formData.missionHeading,
      missionTitle: formData.missionTitle,
      missionDescription: formData.missionDescription,
      missionPoints: formData.missionPoints.filter((point) => point.trim()),
      visionTitle: formData.visionTitle,
      visionDescription: formData.visionDescription,
      valuesBadge: formData.valuesBadge,
      valuesHeading: formData.valuesHeading,
      coreValues: formData.coreValues.filter((item) => item.title.trim()),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-5xl pb-10">
      <ContentPageHeader
        path="about"
        page="About Page"
        icon={<Info className="h-5 w-5" />}
        title="About Page"
        subtitle="Everything on the public /about page. Leave a blank line between paragraphs."
      />

      <div className="space-y-6">
        {/* Hero */}
        <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<Info className="h-5 w-5" />}
            title="Hero"
            hint="Top banner of the About page"
          />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Badge</Label>
              <Input
                name="heroBadge"
                value={formData.heroBadge}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                name="heroTitle"
                value={formData.heroTitle}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <textarea
              name="heroDescription"
              rows={3}
              className={textareaClass}
              value={formData.heroDescription}
              onChange={handleChange}
            />
          </div>
        </section>

        {/* Who we are */}
        <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<Users className="h-5 w-5" />}
            title="Who We Are"
            hint="Intro text, image and the floating badge"
          />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Badge</Label>
              <Input
                name="whoBadge"
                value={formData.whoBadge}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                name="whoTitle"
                value={formData.whoTitle}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <textarea
              name="whoDescription"
              rows={6}
              className={textareaClass}
              value={formData.whoDescription}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Image URL</Label>
              <Input
                name="whoImage"
                value={formData.whoImage}
                onChange={handleChange}
              />
              <S3UploadForm
                id="about-who-image"
                multiple={false}
                onUploadComplete={handleImageUpload}
                isrequired={false}
              />
              {formData.whoImage && (
                <Image
                  src={formData.whoImage}
                  alt="About image preview"
                  width={320}
                  height={200}
                  className="mt-2 h-32 w-auto rounded-lg object-cover"
                />
              )}
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label>Badge Title</Label>
                <Input
                  name="badgeTitle"
                  value={formData.badgeTitle}
                  onChange={handleChange}
                  placeholder="4+ Years"
                />
              </div>
              <div className="space-y-2">
                <Label>Badge Subtitle</Label>
                <Input
                  name="badgeSubtitle"
                  value={formData.badgeSubtitle}
                  onChange={handleChange}
                  placeholder="of Operation in Nepal"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<Target className="h-5 w-5" />}
            title="Mission & Vision"
            hint="Section heading and the two cards"
          />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Badge</Label>
              <Input
                name="missionBadge"
                value={formData.missionBadge}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label>Section Heading</Label>
              <Input
                name="missionHeading"
                value={formData.missionHeading}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-5 rounded-lg border border-zinc-100 p-4">
              <div className="space-y-2">
                <Label>Mission Title</Label>
                <Input
                  name="missionTitle"
                  value={formData.missionTitle}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label>Mission Description</Label>
                <textarea
                  name="missionDescription"
                  rows={8}
                  className={textareaClass}
                  value={formData.missionDescription}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label>Mission Points</Label>
                <div className="space-y-2">
                  {formData.missionPoints.map((point, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        value={point}
                        onChange={(e) => updatePoint(index, e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="flex-none text-red-500 hover:text-red-600"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            missionPoints: prev.missionPoints.filter(
                              (_, i) => i !== index
                            ),
                          }))
                        }
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      missionPoints: [...prev.missionPoints, ""],
                    }))
                  }
                >
                  <Plus className="mr-2 h-4 w-4" /> Add Point
                </Button>
              </div>
            </div>

            <div className="space-y-5 rounded-lg border border-zinc-100 p-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Eye className="h-4 w-4" /> Vision Title
                </Label>
                <Input
                  name="visionTitle"
                  value={formData.visionTitle}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label>Vision Description</Label>
                <textarea
                  name="visionDescription"
                  rows={8}
                  className={textareaClass}
                  value={formData.visionDescription}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Core values */}
        <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<HeartHandshake className="h-5 w-5" />}
            title="Core Values"
            hint="The value cards at the bottom"
          />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Badge</Label>
              <Input
                name="valuesBadge"
                value={formData.valuesBadge}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label>Section Heading</Label>
              <Input
                name="valuesHeading"
                value={formData.valuesHeading}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="space-y-4">
            {formData.coreValues.map((value, index) => (
              <div
                key={index}
                className="space-y-3 rounded-lg border border-zinc-100 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-1 space-y-2">
                    <Label>Title</Label>
                    <Input
                      value={value.title}
                      onChange={(e) =>
                        updateValue(index, "title", e.target.value)
                      }
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="mt-6 flex-none text-red-500 hover:text-red-600"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        coreValues: prev.coreValues.filter(
                          (_, i) => i !== index
                        ),
                      }))
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <textarea
                    rows={2}
                    className={textareaClass}
                    value={value.text}
                    onChange={(e) =>
                      updateValue(index, "text", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                coreValues: [...prev.coreValues, { title: "", text: "" }],
              }))
            }
          >
            <Plus className="mr-2 h-4 w-4" /> Add Value
          </Button>
        </section>
      </div>

      <SaveRow loading={loading} label="Save About Page" />
    </form>
  );
};

export default AboutForm;
