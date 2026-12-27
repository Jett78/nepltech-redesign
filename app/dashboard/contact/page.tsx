"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getAboutPage } from "@/lib/about-page";
import ContactContentForm from "./contact-form";

const ContactContentPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["about-page"],
    queryFn: () => getAboutPage(),
  });

  if (isLoading || !data)
    return <p className="text-sm text-zinc-500">Loading…</p>;

  return <ContactContentForm initialContent={data} />;
};

export default ContactContentPage;
