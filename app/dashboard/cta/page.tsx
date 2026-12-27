"use client";
import React from "react";
import { FormSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { getAboutPage } from "@/lib/about-page";
import CtaContentForm from "./cta-form";

const CtaContentPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["about-page"],
    queryFn: () => getAboutPage(),
  });

  if (isLoading || !data)
    return <FormSkeleton />;

  return <CtaContentForm initialContent={data} />;
};

export default CtaContentPage;
