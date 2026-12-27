"use client";
import React from "react";
import { FormSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { getAboutPage } from "@/lib/about-page";
import StatsContentForm from "./stats-form";

const StatsContentPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["about-page"],
    queryFn: () => getAboutPage(),
  });

  if (isLoading || !data)
    return <FormSkeleton />;

  return <StatsContentForm initialContent={data} />;
};

export default StatsContentPage;
