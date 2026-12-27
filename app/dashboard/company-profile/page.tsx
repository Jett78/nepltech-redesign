"use client";
import React from "react";
import { FormSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { getSiteSetting } from "@/lib/site-setting";
import CompanyProfileForm from "./company-profile-form";

const CompanyProfilePage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["site-setting"],
    queryFn: () => getSiteSetting(),
  });

  if (isLoading || !data)
    return <FormSkeleton />;

  return <CompanyProfileForm initialSetting={data} />;
};

export default CompanyProfilePage;
