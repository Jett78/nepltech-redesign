import React from "react";
import { getAboutPage } from "@/lib/about-page";
import HomeAboutContentForm from "./home-about-form";

const HomeAboutContentPage = async () => {
  const content = await getAboutPage();

  return <HomeAboutContentForm initialContent={content} />;
};

export default HomeAboutContentPage;
