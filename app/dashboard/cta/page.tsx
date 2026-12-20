import React from "react";
import { getAboutPage } from "@/lib/about-page";
import CtaContentForm from "./cta-form";

const CtaContentPage = async () => {
  const content = await getAboutPage();

  return <CtaContentForm initialContent={content} />;
};

export default CtaContentPage;
