"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getAboutPage } from "@/lib/about-page";
import HomeAboutContentForm from "./home-about-form";

const HomeAboutContentPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["about-page"],
    queryFn: () => getAboutPage(),
  });

  if (isLoading || !data)
    return <p className="text-sm text-zinc-500">Loading…</p>;

  return <HomeAboutContentForm initialContent={data} />;
};

export default HomeAboutContentPage;
