"use client";
import React from "react";
import { FormSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { getAboutPage } from "@/lib/about-page";
import AboutForm from "./about-form";

const AboutPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["about-page"],
    queryFn: () => getAboutPage(),
  });

  if (isLoading || !data)
    return <FormSkeleton />;

  return <AboutForm initialContent={data} />;
};

export default AboutPage;
