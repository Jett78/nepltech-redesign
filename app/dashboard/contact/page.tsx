"use client";
import React from "react";
import { FormSkeleton } from "@/components/dashboard-skeletons";
import { useQuery } from "@tanstack/react-query";
import { getAboutPage } from "@/lib/about-page";
import ContactContentForm from "./contact-form";

const ContactContentPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["about-page"],
    queryFn: () => getAboutPage(),
  });

  if (isLoading || !data)
    return <FormSkeleton />;

  return <ContactContentForm initialContent={data} />;
};

export default ContactContentPage;
