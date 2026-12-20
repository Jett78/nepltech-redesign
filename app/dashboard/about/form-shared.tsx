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

export const SectionHeader = ({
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

export const ContentPageHeader = ({
  path,
  page,
  icon,
  title,
  subtitle,
}: {
  path: string;
  page: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <>
    <BreadCrumbs path={path} page={page} />
    <div className="mt-4 mb-6 flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondarymain text-white">
        {icon}
      </span>
      <div>
        <h2 className="text-lg font-bold text-zinc-800">{title}</h2>
        <p className="text-sm text-zinc-400">{subtitle}</p>
      </div>
    </div>
  </>
);

/** Saves only the given fields; other content sections stay untouched. */
export function useContentSave(successMessage: string) {
  const [loading, setLoading] = useState(false);

  const save = async (payload: Partial<AboutPageContent>) => {
    setLoading(true);
    try {
      await aboutPageService.updateAboutPage(payload);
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

export const SaveRow = ({
  loading,
  label,
}: {
  loading: boolean;
  label: string;
}) => (
  <div className="mt-6 flex justify-end">
    <Button type="submit" disabled={loading} className="min-w-36">
      {loading ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" /> Saving...
        </>
      ) : (
        label
      )}
    </Button>
  </div>
);
