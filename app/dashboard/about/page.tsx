import React from "react";
import { getAboutPage } from "@/lib/about-page";
import AboutForm from "./about-form";

const AboutPage = async () => {
  const content = await getAboutPage();

  return <AboutForm initialContent={content} />;
};

export default AboutPage;
