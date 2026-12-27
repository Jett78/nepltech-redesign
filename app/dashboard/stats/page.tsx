"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getAboutPage } from "@/lib/about-page";
import StatsContentForm from "./stats-form";

const StatsContentPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["about-page"],
    queryFn: () => getAboutPage(),
  });

  if (isLoading || !data)
    return <p className="text-sm text-zinc-500">Loading…</p>;

  return <StatsContentForm initialContent={data} />;
};

export default StatsContentPage;
