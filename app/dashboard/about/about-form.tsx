"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { aboutPageService } from "@/services/about-page-service";
import { AboutPageContent } from "@/types/about-page";
import toast from "react-hot-toast";
import {
  BarChart3,
  Eye,
  HeartHandshake,
  Info,
  Loader,
  Plus,
  Target,
  Trash2,
  Users,
} from "lucide-react";
import S3UploadForm from "@/lib/s3-upload";
import Image from "next/image";

const textareaClass =
  "flex w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const SectionHeader = ({
  icon,
  title,
  hint,
}: {
  icon: React.ReactNode;
  title: string;
  hint: string;
}) => (
  <div className="flex items-center gap-3 border-b border-zinc-100 pb-4">
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondarymain/10 text-secondarymain">
      {icon}
    </span>
    <div>
      <h3 className="text-sm font-bold text-zinc-800">{title}</h3>
      <p className="text-xs text-zinc-400">{hint}</p>
    </div>
  </div>
);

const AboutForm = ({
  initialContent,
}: {
  initialContent: AboutPageContent;
}) => {
  const [loading, setLoading] = useState(false);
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

  const handleCtaImageUpload = (urls: string[]) => {
    if (urls[0]) {
      setFormData((prev) => ({ ...prev, ctaImage: urls[0] }));
    }
  };

  const handleContactImageUpload = (urls: string[]) => {
    if (urls[0]) {
      setFormData((prev) => ({ ...prev, contactImage: urls[0] }));
    }
  };

  // --- repeatable rows ---
  const updateStat = (index: number, field: string, value: string) =>
    setFormData((prev) => ({
      ...prev,
      stats: prev.stats.map((stat, i) =>
        i === index
          ? { ...stat, [field]: field === "num" ? Number(value) || 0 : value }
          : stat
      ),
    }));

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
    setLoading(true);
    try {
      await aboutPageService.updateAboutPage({
        ...formData,
        stats: formData.stats.filter((stat) => stat.text.trim()),
        missionPoints: formData.missionPoints.filter((point) => point.trim()),
        coreValues: formData.coreValues.filter((item) => item.title.trim()),
      });
      toast.success("About page saved successfully");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save about page"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-5xl pb-10">
      <BreadCrumbs path="about" page="About Page" />
      <div className="mt-4 mb-6 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondarymain text-white">
          <Info className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-zinc-800">About Page</h2>
          <p className="text-sm text-zinc-400">
            Everything on the public /about and /contact pages, plus the CTA
            section shown across the site. Leave a blank line between
            paragraphs.
          </p>
        </div>
      </div>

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

        {/* Stats */}
        <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<BarChart3 className="h-5 w-5" />}
            title="Count Stats"
            hint="The animated numbers band"
          />
          <div className="space-y-3">
            {formData.stats.map((stat, index) => (
              <div key={index} className="flex items-end gap-3">
                <div className="w-28 space-y-2">
                  <Label>Number</Label>
                  <Input
                    type="number"
                    value={stat.num}
                    onChange={(e) => updateStat(index, "num", e.target.value)}
                  />
                </div>
                <div className="w-20 space-y-2">
                  <Label>Suffix</Label>
                  <Input
                    value={stat.suffix}
                    onChange={(e) =>
                      updateStat(index, "suffix", e.target.value)
                    }
                    placeholder="+"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <Label>Label</Label>
                  <Input
                    value={stat.text}
                    onChange={(e) => updateStat(index, "text", e.target.value)}
                    placeholder="Satisfied Clients"
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="text-red-500 hover:text-red-600"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      stats: prev.stats.filter((_, i) => i !== index),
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
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                stats: [...prev.stats, { num: 0, suffix: "+", text: "" }],
              }))
            }
          >
            <Plus className="mr-2 h-4 w-4" /> Add Stat
          </Button>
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

        {/* CTA */}
        <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<Info className="h-5 w-5" />}
            title="CTA Section"
            hint="Shown on the homepage, services, portfolio, career and pricing pages"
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
              id="about-cta-image"
              multiple={false}
              onUploadComplete={handleCtaImageUpload}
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

        {/* Contact page */}
        <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <SectionHeader
            icon={<Info className="h-5 w-5" />}
            title="Contact Page"
            hint="Side image and texts on /contact — phone, email, address and map come from Company Profile"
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
              id="about-contact-image"
              multiple={false}
              onUploadComplete={handleContactImageUpload}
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
      </div>

      <div className="mt-6 flex justify-end">
        <Button type="submit" disabled={loading} className="min-w-36">
          {loading ? (
            <>
              <Loader className="mr-2 h-4 w-4 animate-spin" /> Saving...
            </>
          ) : (
            "Save About Page"
          )}
        </Button>
      </div>
    </form>
  );
};

export default AboutForm;
