import React from "react";
import { getAboutPage } from "@/lib/about-page";
import StatsContentForm from "./stats-form";

const StatsContentPage = async () => {
  const content = await getAboutPage();

  return <StatsContentForm initialContent={content} />;
};

export default StatsContentPage;
