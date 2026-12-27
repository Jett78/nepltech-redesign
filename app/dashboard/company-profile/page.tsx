"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getSiteSetting } from "@/lib/site-setting";
import CompanyProfileForm from "./company-profile-form";

const CompanyProfilePage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["site-setting"],
    queryFn: () => getSiteSetting(),
  });

  if (isLoading || !data)
    return <p className="text-sm text-zinc-500">Loading…</p>;

  return <CompanyProfileForm initialSetting={data} />;
};

export default CompanyProfilePage;
