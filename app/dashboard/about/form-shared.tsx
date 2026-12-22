"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import BreadCrumbs from "@/components/ui/bread-crumb";
import { aboutPageService } from "@/services/about-page-service";
import { AboutPageContent } from "@/types/about-page";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";

export const textareaClass =
  "flex w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

/** Standard dashboard form card, same as pricing/services add pages. */
export const formCardClass =
  "bg-white p-6 space-y-8 border border-primarymain/20 rounded-md mt-10";

export const SectionHeader = ({
  title,
  hint,
}: {
  icon?: React.ReactNode;
  title: string;
  hint?: string;
}) => (
  <div className="border-b border-primarymain/10 pb-3">
    <h3 className="text-base font-semibold">{title}</h3>
    {hint && <p className="text-xs text-zinc-400">{hint}</p>}
  </div>
);

export const ContentPageHeader = ({
  path,
  page,
}: {
  path: string;
  page: string;
  icon?: React.ReactNode;
  title?: string;
  subtitle?: string;
}) => <BreadCrumbs path={path} page={page} />;

/** Saves only the given fields; other content sections stay untouched. */
export function useContentSave(successMessage: string) {
  const [loading, setLoading] = useState(false);

  const save = async (payload: Partial<AboutPageContent>) => {
    setLoading(true);
    try {
      await aboutPageService.updateAboutPage(payload);
      // Bust the public-page cache so the change shows immediately.
      await fetch("/api/revalidate-content", { method: "POST" }).catch(
        () => null
      );
      toast.success(successMessage);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save content"
      );
    } finally {
      setLoading(false);
    }
  };

  return { loading, save };
}

export const SaveRow = ({ loading }: { loading: boolean; label?: string }) => (
  <Button type="submit" disabled={loading}>
    {loading ? (
      <div className="flex gap-2">
        <Loader className="animate-spin h-4 w-4" />
        Submitting
      </div>
    ) : (
      "Submit"
    )}
  </Button>
);
