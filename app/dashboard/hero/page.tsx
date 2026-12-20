import React from "react";
import { getAboutPage } from "@/lib/about-page";
import HeroContentForm from "./hero-form";

const HeroContentPage = async () => {
  const content = await getAboutPage();

  return <HeroContentForm initialContent={content} />;
};

export default HeroContentPage;
